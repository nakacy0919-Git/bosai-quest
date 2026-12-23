import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewRoom,reviewView,reviewApply,reviewRoles,demoMission,jumpTo,stageNames} from '../public/review-model.js';
import {renderShelter} from '../public/shelter-ui.js';
for(const mode of ['digital','hybrid','classic'])test('review studio: '+mode+' complete flow and scoped actual views',()=>{
 const room=reviewRoom({teams:2,size:3,mode:mode==='classic'?'classic':'shelter',hybrid:mode==='hybrid'});
 const roles=reviewRoles(room);assert.equal(roles.length,mode==='hybrid'?3:7);
 assert.equal(reviewView(room,'host').status,'lobby');
 reviewApply(room,'host',{type:'start'});
 assert.throws(()=>reviewApply(room,roles[1].id,{type:'next',confirm:true}));
 if(mode!=='classic'){
  const role=roles[1].id,p=reviewView(room,role);assert.equal(p.shelter.length,1);assert(!JSON.stringify(p).includes(room.hostToken));assert.match(renderShelter(p,{seat:0}),/困りごと|支援QR/);
  if(mode==='digital'){
   const c=room.shelter[0].supportCards.find(c=>c.target===0);
   assert(!JSON.stringify(p).includes(c.code));reviewApply(room,'seat:0',{type:'s-link-support',code:c.code});
   assert.equal(reviewView(room,'host').shelter[0].supportCases[0].linked.length,1);
   assert(!reviewView(room,'seat:0').shelter[0].supportCases[0].resolved);
  }
 }
 for(let i=0;i<stageNames(room).length;i++){
  if(mode!=='classic')reviewApply(room,'host',{type:'event'});
  demoMission(room);assert(reviewView(room,'host').missions[room.stage].every(m=>m.done));reviewApply(room,'host',{type:'next'});
 }
 assert.equal(room.status,'reflection');assert(reviewView(room,'host').missions.flat().every(m=>m.done));
});
test('jump uses legitimate prerequisites and reaches any mission or reflection',()=>{
 for(const hybrid of [false,true])for(const scenarioMode of ['standard','varied','challenge'])for(const size of [3,6]){
  const r=reviewRoom({teams:5,size,hybrid,scenarioMode});jumpTo(r,4);assert.equal(r.stage,4);
  assert(reviewView(r,'host').missions.slice(0,4).flat().every(m=>m.done));jumpTo(r,5);assert.equal(r.status,'reflection');assert(reviewView(r,'host').missions.flat().every(m=>m.done));
 }
});
