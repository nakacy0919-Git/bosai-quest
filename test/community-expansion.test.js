import test from 'node:test';
import assert from 'node:assert/strict';
import {RESIDENTS,PICTOS,STOCK,ZONES,ZONE_CAPACITY,residentAt,incidentDefinition,roleInteraction,compatibleMethods,layoutEvaluation} from '../public/shelter.js';
import {COMMUNITY_PROFILES} from '../public/shelter-expansion.js';
import {makeRoom,apply,view,actorFor} from '../public/engine.js';
import {reviewRoom,demoMission} from '../public/review-model.js';
import {createPractice,renderPractice,practiceAction} from '../public/tutorial.js';
import {paperMarkup} from '../public/paper.js';
const host={host:true};
test('24 distinct residents, 12 pictograms, 11 supplies, 20 incident types',()=>{
 assert.equal(RESIDENTS.length,24);assert.equal(new Set(RESIDENTS.map(p=>p.name)).size,24);
 assert.equal(PICTOS.length,12);assert.equal(Object.keys(STOCK).length,11);
 assert.equal(new Set(Array.from({length:5},(_,s)=>Array.from({length:4},(_,v)=>incidentDefinition(s,v).id)).flat()).size,20);
 for(const x of COMMUNITY_PROFILES){assert.deepEqual(RESIDENTS.find(p=>p.name===x.person.name),x.person);assert(x.plan.problem&&x.plan.steps.length===3&&x.layout);assert(x.interaction.methods.length>=2);assert(Object.hasOwn(STOCK,x.person.need));assert(roleInteraction(x.person).constraint)}
});
test('standard printed cards preserve original roles and supplies',()=>{
 const r=makeRoom({size:6,teams:2,mode:'shelter',scenarioMode:'standard',hybrid:true,rehearsal:true});
 assert.equal(Object.keys(r.shelter[0].stock).length,6);assert.equal(r.shelter[0].picto.length,2);assert(r.eventVariants.every(x=>x===0));
 assert.equal(residentAt(r,0).name,'サンギタ');assert.equal(residentAt(r,5).name,'鈴木');
});
test('every scenario variant can be completed through actual rules: 2–6 players, role play, both new settings',()=>{
 const seen=new Set();
 for(const mode of ['varied','challenge'])for(const size of [2,3,4,5,6])for(const variant of [0,1,2,3]){
  const r=reviewRoom({size,teams:2,mode:'shelter',scenarioMode:mode,rolePlay:true,tutorial:false,pace:'team'});
  r.eventVariants=Array(5).fill(variant);
  for(const t of r.shelter){
   for(const profile of t.roles){seen.add(profile)}
   for(const c of t.supportCases){const person=residentAt(r,c.seat);const extra=COMMUNITY_PROFILES.find(x=>x.person.name===person.name);if(extra)assert.equal(c.problem,extra.plan.problem);assert.equal(new Set(t.supportCards.filter(card=>card.target===c.seat).map(card=>card.owner)).size,c.required);if(mode==='challenge')assert.equal(c.required,Math.min(size-1,4));}
   for(const c of t.supportCards)assert(compatibleMethods(r,c.owner,c.target).length);
   const count=mode==='challenge'&&size>=3?3:2;assert.equal(t.picto.length,count);assert.equal(layoutEvaluation(r,t).requiredSigns,count);
  }
  apply(r,host,{type:'start'});
  for(let stage=0;stage<5;stage++){
   assert.equal(r.stage,stage);apply(r,host,{type:'event'});demoMission(r);
   assert(view(r,host).missions[stage].every(m=>m.done));assert(r.shelter.every(t=>t.incidents[stage].resolved));
   apply(r,host,{type:'next'});
  }
  assert.equal(r.status,'reflection');assert(view(r,host).missions.flat().every(m=>m.done));
 }
 assert(seen.size>=20);
});
test('tutorial explicitly states current side and next action without mutating the game',()=>{
 const r=reviewRoom({size:4,rolePlay:true,scenarioMode:'varied',tutorial:true});
 const state=view(r,actorFor(r,'demo-seat-0')),p=createPractice(1,false,true);
 const before=JSON.stringify(state);assert.match(renderPractice(p,state),/いま行う操作 1 \/ 6 · 支援を渡す側/);
 assert(practiceAction(p,'offer'));assert(!practiceAction(p,'wrong'));assert.equal(p.step,1);
 assert.match(renderPractice(p,state),/相手の状況や説明と一致しません/);assert.equal(JSON.stringify(state),before);
});
