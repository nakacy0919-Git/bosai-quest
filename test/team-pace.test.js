import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRoom,apply,view,actorFor,token,joinAvailable} from '../public/engine.js';
import {residentAt,shelterProgress,RESIDENTS} from '../public/shelter.js';
import {renderShelter,rolePickerMarkup,roleIntroMarkup,guideMarkup} from '../public/shelter-ui.js';
import {demoMission,jumpTo,reviewRoom} from '../public/review-model.js';
import {handleMessage} from '../src/protocol.js';
const H={host:true},p=(r,s)=>actorFor(r,'demo-seat-'+s),a=(r,s,action)=>apply(r,p(r,s),action);
const next=(r,s,stage)=>a(r,s,{type:'s-team-next',stage});
const finishSupport=(r,t)=>{for(const x of r.shelter[t].supportCards.filter(x=>!x.used))a(r,x.target,{type:'s-link-support',code:x.code})};
test('independent team stages gate server actions, advance together internally, and preserve other team clocks',()=>{
 const r=makeRoom({mode:'shelter',pace:'team',teams:2,size:2,rehearsal:true});apply(r,H,{type:'start'});
 const bClock=r.shelter[1].stageAt;
 assert.throws(()=>next(r,0,0),/完了/);
 assert.throws(()=>a(r,0,{type:'s-draw',index:0,strokes:[[[0,0],[10,10]]]}),/開始/);
 finishSupport(r,0);const v=view(r,p(r,0));assert.match(renderShelter(v,{seat:0}),/次のミッションへ/);
 assert.throws(()=>a(r,0,{type:'s-end-teams',confirm:true}));
 apply(r,H,{type:'pause'});assert.throws(()=>next(r,0,0),/一時停止/);apply(r,H,{type:'pause'});
 next(r,0,0);
 assert.equal(view(r,p(r,0)).stage,1);assert.equal(view(r,p(r,1)).stage,1);assert.equal(view(r,p(r,2)).stage,0);assert.equal(view(r,H).stage,0);
 assert(r.shelter[1].stageAt>=bClock);
 assert.throws(()=>next(r,1,0),/すでに/);assert.throws(()=>next(r,2,1),/すでに/);
 assert.throws(()=>a(r,2,{type:'s-draw',index:0,strokes:[[[0,0],[10,10]]]}),/開始/);
 assert.match(renderShelter(view(r,H),{seat:0}),/M2 · ピクトグラム/);
 apply(r,H,{type:'event'});assert(!r.shelter[0].incidents[0]);assert(r.shelter[1].incidents[0]);
 finishSupport(r,1);a(r,2,{type:'s-event',stage:0,confirmed:true});a(r,3,{type:'s-event',stage:0,confirmed:true});next(r,2,0);
 assert.equal(r.stage,1);
});
test('team mode completes all five missions with 2 through 6 participants, in each scenario and paper/digital formats',()=>{
 for(const size of [2,3,4,5,6])for(const scenarioMode of ['standard','varied','challenge'])for(const hybrid of [false,true]){
  const r=reviewRoom({teams:2,size,mode:'shelter',pace:'team',roleMode:'choice',scenarioMode,hybrid});
  apply(r,H,{type:'start'});
  for(let i=0;i<5;i++){
   demoMission(r);assert(r.shelter.every(t=>shelterProgress(r,t.team,i).done));
   if(hybrid){apply(r,actorFor(r,r.teamKeys[0]),{type:'s-team-next',stage:i,asSeat:0})}else next(r,0,i);
   assert.equal(view(r,p(r,size)).stage,i);
   if(i===4){assert.equal(view(r,p(r,0)).status,'reflection');assert.equal(r.status,'running');assert.match(renderShelter(view(r,p(r,0)),{seat:0}),/ほかのチームはまだ進行中/);assert.throws(()=>a(r,0,{type:'s-facility',facility:'受付',cell:0}))}
   next(r,size,i);
  }
  assert.equal(r.status,'reflection');assert(view(r,H).missions.flat().every(m=>m.done));
 }
});
test('role selection swaps only unclaimed roles, cannot change after start, and regenerates the right support cases',()=>{
 const r=makeRoom({mode:'shelter',teams:2,size:5,rehearsal:true,roleMode:'choice',pace:'team',scenarioMode:'varied'});
 const initial=[...r.shelter[0].roles],other=[...r.shelter[1].roles],code=r.shelter[1].supportCards[0].code;
 const v=view(r,p(r,0));assert.equal(v.roleChoices.length,5);assert.equal(v.shelter[0].supportCards.length,0);assert.match(rolePickerMarkup(v),/おまかせ/);
 a(r,0,{type:'s-choose-role',role:initial[1]});
 assert.equal(residentAt(r,0),RESIDENTS[initial[1]]);assert.equal(residentAt(r,1),RESIDENTS[initial[0]]);
 assert.throws(()=>a(r,1,{type:'s-choose-role',role:initial[1]}),/選択済み/);
 assert.throws(()=>a(r,1,{type:'s-choose-role',role:99}));
 assert.equal(r.shelter[1].supportCards[0].code,code);assert.deepEqual(r.shelter[1].roles,other);
 assert(r.shelter[0].supportCases.every(c=>c.name===residentAt(r,c.seat).name&&c.need===residentAt(r,c.seat).need));
 assert.match(roleIntroMarkup(view(r,p(r,0)),true),/ニックネーム|架空の住民/);
 assert.equal(view(r,p(r,1)).roleChoices.find(x=>x.role===initial[1]).available,false);
 a(r,1,{type:'s-choose-role',role:null});assert.equal(view(r,p(r,1)).roleChosen,true);
 apply(r,H,{type:'remove-seat',seat:0});assert(!r.shelter[0].roleClaims[0]);joinAvailable(r,{team:0,name:'New',playerToken:token()});
 apply(r,H,{type:'start'});assert.throws(()=>a(r,1,{type:'s-choose-role',role:null}));assert(!view(r,p(r,1)).roleChoices);
 assert.equal(new Set(r.shelter[0].roles).size,5);assert.match(guideMarkup(),/登場人物12人/);
});
test('challenge/varied roles include at least two language groups, paper roles cannot be swapped',()=>{
 for(const size of [2,3,4,5,6])for(const scenarioMode of ['varied','challenge'])for(let i=0;i<8;i++){
  const r=makeRoom({mode:'shelter',teams:5,size,scenarioMode});
  for(const t of r.shelter){const langs=t.roles.map(i=>RESIDENTS[i].language);assert(langs.includes('日本語'));assert(langs.some(l=>l!=='日本語'))}
 }
 const r=makeRoom({mode:'shelter',teams:2,size:2,roleMode:'choice',hybrid:true,rehearsal:true});assert.equal(r.roleMode,'auto');assert.throws(()=>a(r,0,{type:'s-choose-role',role:1}));
});
test('classroom synchronized mode, independent early finish, and review chapter jump remain compatible',()=>{
 const r=reviewRoom({pace:'host',roleMode:'choice'});apply(r,H,{type:'start'});demoMission(r);assert.throws(()=>next(r,0,0));apply(r,H,{type:'next'});assert.equal(r.stage,1);
 const t=reviewRoom({pace:'team'});jumpTo(t,4);assert.equal(t.stage,4);assert(t.shelter.every(x=>x.stage===4));jumpTo(t,5);assert.equal(t.status,'reflection');
 const early=reviewRoom({pace:'team'});apply(early,H,{type:'start'});assert.throws(()=>apply(early,H,{type:'s-end-teams'}));apply(early,H,{type:'s-end-teams',confirm:true});assert.equal(early.status,'reflection');
});
test('WebSocket protocol stores pace and role mode, rejects player host operations and preserves authority',async()=>{
 let r;const packets=[];const io={id:'12345678',load:()=>r,save:v=>{r=v},attach:()=>{},broadcast:()=>{},send:p=>packets.push(p)};
 const host={},guest={},hostToken=token(),pt=token();
 const send=(session,msg)=>handleMessage(io,session,JSON.stringify(msg));
 await send(host,{type:'create',token:hostToken,mode:'shelter',pace:'team',roleMode:'choice',teams:2,size:2});
 assert.equal(r.pace,'team');assert.equal(r.roleMode,'choice');
 await send(guest,{type:'join',token:pt,name:'G',team:0});
 await send(guest,{type:'s-choose-role',role:null});assert(view(r,actorFor(r,pt)).roleChosen);
 await send(guest,{type:'s-end-teams',confirm:true});assert.equal(packets.at(-1).type,'error');
});
