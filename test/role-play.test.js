import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRoom,apply,actorFor,view} from '../public/engine.js';
import {residentAt,roleInteraction,compatibleMethods,RESIDENTS} from '../public/shelter.js';
import {renderShelter} from '../public/shelter-ui.js';
import {reviewRoom,demoMission,jumpTo} from '../public/review-model.js';
import {createPractice,practiceAction,renderPractice} from '../public/tutorial.js';
import {paperMarkup} from '../public/paper.js';
const H={host:true};
const a=(r,s,x)=>apply(r,actorFor(r,'demo-seat-'+s),x);
const v=(r,s)=>view(r,actorFor(r,'demo-seat-'+s));
test('individual support requires a compatible two-person dialogue, verified meaning and QR; code hidden until acceptance',()=>{
 const r=reviewRoom({teams:2,size:4,roleMode:'auto',rolePlay:true,pace:'team'});
 apply(r,H,{type:'start'});
 const c=r.shelter[0].supportCards.find(c=>c.owner===0&&c.target!==0);
 const owner=c.owner,target=c.target;
 assert.equal(residentAt(r,owner).name,'サンギタ');
 assert(!roleInteraction(residentAt(r,owner)).methods.includes('speech'));
 assert(!v(r,owner).shelter[0].supportCards.find(x=>x.id===c.id).code);
 assert.throws(()=>a(r,target,{type:'s-link-support',code:c.code}),/理解確認/);
 assert.throws(()=>a(r,target,{type:'s-offer-support',id:c.id,seat:target,method:'easy'}));
 assert.throws(()=>a(r,owner,{type:'s-offer-support',id:c.id,seat:(target+1)%4,method:'easy'}));
 assert.throws(()=>a(r,owner,{type:'s-offer-support',id:c.id,seat:target,method:'speech'}),/伝わりません/);
 a(r,owner,{type:'s-offer-support',id:c.id,seat:target,method:'easy'});
 const incoming=v(r,target).shelter[0].supportOffers.find(o=>o.id===c.id);
 assert(incoming.choices.includes(c.title));assert.equal(incoming.choices.length,3);
 assert(!Object.hasOwn(incoming,'correct'));assert(!Object.hasOwn(incoming,'title'));
 assert(!v(r,4).shelter[0].supportOffers.some(o=>o.id===c.id));
 assert.throws(()=>a(r,owner,{type:'s-accept-support',id:c.id,choice:c.title}));
 assert.throws(()=>a(r,target,{type:'s-accept-support',id:c.id,choice:'間違い'}),/一致しません/);
 assert.throws(()=>a(r,target,{type:'s-link-support',code:c.code}),/理解確認/);
 a(r,target,{type:'s-accept-support',id:c.id,choice:c.title});
 assert.equal(v(r,owner).shelter[0].supportCards.find(x=>x.id===c.id).code,c.code);
 a(r,target,{type:'s-link-support',code:c.code});
 assert.equal(r.connections.at(-1).method,'easy');
 assert(c.used);
 assert.throws(()=>a(r,target,{type:'s-link-support',code:c.code}));
});
test('resident role restriction UI shows situational constraints; private support card target and QR are concealed',()=>{
 const r=reviewRoom({teams:2,size:4,rolePlay:true,pace:'team'});
 apply(r,H,{type:'start'});let state=v(r,0);
 assert.match(renderShelter(state,{seat:0,playerTab:'mission'}),/はい・いいえ・どこ・ありがとう/);
 const support=renderShelter(state,{seat:0,playerTab:'support'});
 assert.match(support,/相手を探して支援を提案/);
 assert(!support.includes(r.shelter[0].supportCards.find(c=>c.owner===0).code));
 const c=r.shelter[0].supportCards.find(c=>c.target===0);
 a(r,c.owner,{type:'s-offer-support',id:c.id,seat:0,method:'easy'});
 assert.match(renderShelter(v(r,0),{seat:0,playerTab:'mission'}),/仲間から届いた支援/);
});
test('roster needs compatible method; own supplies and placement are delegated, not simulated disability',()=>{
 const r=reviewRoom({teams:2,size:2,rolePlay:true,pace:'team'});jumpTo(r,2);
 assert.throws(()=>a(r,1,{type:'s-roster',seat:0,fields:residentAt(r,0),method:'speech'}),/伝え方/);
 demoMission(r);
 apply(r,H,{type:'next'});const item=residentAt(r,0).need;
 assert.throws(()=>a(r,0,{type:'s-allocate',seat:0,item}),/仲間に届け/);demoMission(r);apply(r,H,{type:'next'});
 assert.throws(()=>a(r,0,{type:'s-place',seat:0,cell:1}),/仲間に配置/);
 demoMission(r);assert(view(r,H).missions[4].every(m=>m.done));
});
test('all role pairs have a compatible method, and 2–6 person teams can finish all five missions in each scenario and format',()=>{
 for(let i=0;i<RESIDENTS.length;i++)for(let j=0;j<RESIDENTS.length;j++)assert(roleInteraction(RESIDENTS[i]).methods.some(x=>roleInteraction(RESIDENTS[j]).methods.includes(x)));
 for(const size of [2,3,4,5,6])for(const scenarioMode of ['standard','varied','challenge'])for(const hybrid of [false,true]){
  const r=reviewRoom({teams:2,size,rolePlay:true,pace:'team',scenarioMode,hybrid});jumpTo(r,5);
  assert.equal(r.status,'reflection');assert(view(r,H).missions.flat().every(x=>x.done));
 }
});
test('hybrid roles share only their team, no QR codes returned, shared roster and printed rules work',()=>{
 const r=reviewRoom({teams:2,size:2,rolePlay:true,hybrid:true,pace:'team'});
 apply(r,H,{type:'start'});
 const shared=actorFor(r,r.teamKeys[0]);const c=r.shelter[0].supportCards[0];
 assert.throws(()=>apply(r,shared,{type:'s-offer-support',id:c.id,seat:c.target,method:'easy',asSeat:2}));
 apply(r,shared,{type:'s-offer-support',id:c.id,seat:c.target,method:'easy',asSeat:c.owner});
 const state=view(r,shared);assert.equal(state.shelter.length,1);assert(state.shelter[0].supportCards.every(c=>!c.code&&!Object.hasOwn(c,'target')));
 assert.match(renderShelter(state,{seat:c.target}),/仲間から届いた支援/);assert.match(paperMarkup(view(r,H)),/本人の理解確認|相手が理解確認/);
 apply(r,shared,{type:'s-accept-support',id:c.id,choice:c.title,asSeat:c.target});
 apply(r,shared,{type:'s-link-support',code:c.code,asSeat:c.target});
 assert(c.used);
});
test('role-play tutorial practices proposal, compatible method, recipient understanding, and scan in order',()=>{
 const r=makeRoom({teams:2,size:4,mode:'shelter',rolePlay:true,rehearsal:true});
 const state=v(r,0),p=createPractice(1,true,true);
 assert.match(renderPractice(p,state),/詳しい日本語の案内が分からない/);
 assert.equal(practiceAction(p,'show'),false);
 for(const action of ['offer','method','accept','show','scan','connect'])assert(practiceAction(p,action));
 assert.equal(p.done[0],1);
 const m=createPractice(3,true,true);assert(practiceAction(m,'roster'));assert(!practiceAction(m,'need'));assert(practiceAction(m,'method'));assert(practiceAction(m,'need'));assert(practiceAction(m,'request'));assert(practiceAction(m,'confirm'));
});
