import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRoom,apply,view,actorFor} from '../public/engine.js';
import {createPractice,practiceAction,practiceComplete,renderBriefing,renderPractice} from '../public/tutorial.js';
import {reviewRoom,jumpTo,demoMission} from '../public/review-model.js';
import {renderShelter} from '../public/shelter-ui.js';
const H={host:true},player=(r,i)=>actorFor(r,'demo-seat-'+i);
test('briefing has no clock and denies real missions, role swaps, and unauthorized start; everyone ready unlocks start',()=>{
 const r=makeRoom({mode:'shelter',teams:2,size:4,tutorial:true,roleMode:'choice',pace:'team',rehearsal:true});
 apply(r,H,{type:'start'});assert.equal(r.status,'briefing');assert.equal(r.stageAt,null);assert.equal(r.startedAt,null);
 assert(r.shelter.every(t=>t.stageAt===null));
 assert.throws(()=>apply(r,player(r,0),{type:'s-link-support',code:r.shelter[0].supportCards[0].code}),/進行中/);
 assert.throws(()=>apply(r,player(r,0),{type:'s-choose-role',role:null}));
 assert.throws(()=>apply(r,player(r,0),{type:'s-start-missions',confirm:true}),/ホスト/);
 assert.throws(()=>apply(r,H,{type:'s-start-missions'}),/準備完了/);
 assert.match(renderBriefing(view(r,H),createPractice()),/0 \/ 8/);
 for(let i=0;i<8;i++)apply(r,player(r,i),{type:'s-tutorial-ready',seat:7});
 apply(r,player(r,0),{type:'s-tutorial-ready'});
 assert.equal(r.tutorialReady.length,8);
 assert.match(renderBriefing(view(r,player(r,0)),createPractice()),/準備完了/);
 assert.equal(r.stageAt,null);apply(r,H,{type:'s-start-missions'});
 assert.equal(r.status,'running');assert(r.startedAt>0);assert(r.shelter.every(t=>t.stageAt===r.startedAt));assert.throws(()=>apply(r,player(r,0),{type:'s-tutorial-ready'}));
});
test('paper readiness is counted once per team and host can explicitly override readiness',()=>{
 const r=makeRoom({mode:'shelter',teams:2,size:2,tutorial:true,hybrid:true,rehearsal:true});
 apply(r,H,{type:'start'});const t=actorFor(r,r.teamKeys[0]);
 assert.throws(()=>apply(r,t,{type:'s-tutorial-ready',asSeat:2}));
 apply(r,t,{type:'s-tutorial-ready',asSeat:0});apply(r,t,{type:'s-tutorial-ready',asSeat:1});assert.deepEqual(r.tutorialReady,[0]);
 assert.throws(()=>apply(r,H,{type:'s-start-missions'}));apply(r,H,{type:'s-start-missions',confirm:true});assert.equal(r.status,'running');
});
test('each practice step must be taken in order and only all six allow readiness',()=>{
 const r=makeRoom({mode:'shelter',teams:2,size:4,tutorial:true,rehearsal:true});const v=view(r,player(r,0)),p=createPractice();
 const sequence=[['role'],['show','scan','connect'],['draw','share','meaning'],['roster','need','request','confirm'],['supply','recipient','deliver','receive'],['resident','zone','facility','entrance','agree']];
 for(const [i,actions] of sequence.entries()){
  assert.equal(p.lesson,i);assert.match(renderPractice(p,v),/なぜ行うの？/);assert(!practiceAction(p,'next'));assert(!practiceAction(p,'wrong'));
  for(const action of actions)assert(practiceAction(p,action));
  if(i<5){assert(!practiceComplete(p));assert(practiceAction(p,'next'))}
 }
 assert(practiceComplete(p));assert.match(renderPractice(p,v),/準備完了/);
 assert(practiceAction(p,'back'));assert(practiceAction(p,'next'));assert(practiceComplete(p));
 assert.equal(r.status,'lobby');assert.equal(r.connections.length,0);
});
test('host can advance just a stuck team with confirmation, preserving other team clock and incomplete result',()=>{
 const r=reviewRoom({size:4,pace:'team',tutorial:true});apply(r,H,{type:'start'});apply(r,H,{type:'s-start-missions',confirm:true});const time=r.shelter[1].stageAt;
 assert.throws(()=>apply(r,player(r,0),{type:'s-host-team-next',team:0,stage:0,confirm:true}));
 assert.throws(()=>apply(r,H,{type:'s-host-team-next',team:0,stage:0}));
 assert.match(renderShelter(view(r,H),{seat:0}),/この班を次へ進める/);
 apply(r,H,{type:'s-host-team-next',team:0,stage:0,confirm:true});
 assert.equal(r.shelter[0].stage,1);assert.equal(r.shelter[1].stage,0);assert.equal(r.shelter[1].stageAt,time);assert.equal(view(r,H).missions[0][0].done,false);
 assert.throws(()=>apply(r,H,{type:'s-host-team-next',team:0,stage:0,confirm:true}));
});
test('review shortcuts still advance with tutorial on; existing rooms without tutorial start directly',()=>{
 const r=reviewRoom({tutorial:true,pace:'team'});jumpTo(r,2);assert.equal(r.stage,2);assert.equal(r.status,'running');demoMission(r);
 const old=reviewRoom();apply(old,H,{type:'start'});assert.equal(old.status,'running');
});
