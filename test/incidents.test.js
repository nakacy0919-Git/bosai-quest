import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRoom,apply,view,actorFor} from '../public/engine.js';
import {RESIDENTS,ZONES,incidentFor,shelterProgress,INCIDENTS,LAYOUT_FACILITY_RULES} from '../public/shelter.js';
import {renderShelter,storyMarkup,guideMarkup} from '../public/shelter-ui.js';
const host={host:true};
const as=(r,s,a)=>apply(r,actorFor(r,'demo-seat-'+s),a);
const make=(size=5)=>{const r=makeRoom({mode:'shelter',teams:2,size,rehearsal:true});apply(r,host,{type:'start'});return r};
const all=(r,cb)=>{for(let s=0;s<r.size*r.teams;s++)cb(s,Math.floor(s/r.size)*r.size+(s%r.size+1)%r.size)};
const seen=r=>{for(const t of r.shelter)for(const c of t.supportCards)as(r,c.target,{type:'s-link-support',code:c.code})};
const draw=r=>{for(const t of r.shelter)for(let i=0;i<t.picto.length;i++){const p=t.picto[i];as(r,p.owner,{type:'s-draw',index:i,strokes:[[[5,5],[90,90]]]});as(r,t.team*r.size+(i+1)%r.size,{type:'s-guess',index:i,label:p.label})}};
const roster=r=>all(r,(s,o)=>{as(r,o,{type:'s-roster',seat:s,fields:RESIDENTS[s%r.size]});as(r,s,{type:'s-confirm-roster'})});
const supply=r=>all(r,(s,o)=>{const t=r.shelter[Math.floor(s/r.size)],item=RESIDENTS[s%r.size].need;if(t.stock[item]===t.allocations.filter(a=>a.item===item).length)as(r,o,{type:'s-request',item});as(r,o,{type:'s-allocate',seat:s,item});as(r,s,{type:'s-receive',item})});
const next=r=>apply(r,host,{type:'next'});
const event=r=>apply(r,host,{type:'event'});
const confirm=(r,s,stage)=>as(r,s,{type:'s-event',stage,confirmed:true});
test('five optional incidents have genuine mission effects and remain solvable for every team size',()=>{
 for(const size of [3,4,5,6]){
  const r=make(size);assert.throws(()=>as(r,0,{type:'event'}));event(r);assert.throws(()=>event(r));assert.throws(()=>confirm(r,0,0));seen(r);assert.throws(()=>next(r));
  for(const t of r.shelter){const b=t.team*size;confirm(r,b,0);assert.throws(()=>confirm(r,b,0));confirm(r,b+1,0)}next(r);
  event(r);assert.equal(r.shelter[0].picto.length,3);assert.equal(view(r,actorFor(r,'demo-seat-0')).shelter[0].picto[2].label,undefined);draw(r);assert(incidentFor(r.shelter[0],1).resolved);next(r);
  roster(r);event(r);for(const t of r.shelter){const e=incidentFor(t,2),b=t.team*size;assert.equal(t.roster[e.target].confirmed,false);assert.throws(()=>confirm(r,b,2));as(r,e.target,{type:'s-confirm-roster'});assert.throws(()=>confirm(r,e.target,2));confirm(r,b+(e.target-b+1)%size,2)}next(r);
  event(r);for(const t of r.shelter){const e=incidentFor(t,3);assert.equal(t.stock[e.item],0);assert.throws(()=>as(r,t.team*size,{type:'s-allocate',seat:t.team*size,item:e.item}))}supply(r);assert(r.shelter.every(t=>incidentFor(t,3).resolved));next(r);
  event(r);for(const t of r.shelter){const b=t.team*size;assert.throws(()=>confirm(r,b,4));as(r,b,{type:'s-facility',facility:'受付',cell:1});assert.throws(()=>confirm(r,b,4));as(r,b,{type:'s-facility',facility:'受付',cell:0});for(const [facility,rule] of Object.entries(LAYOUT_FACILITY_RULES))as(r,b,{type:'s-facility',facility,cell:rule.cells[0]});confirm(r,b,4)}
  all(r,(s,o)=>{as(r,o,{type:'s-place',seat:s,cell:ZONES.indexOf(RESIDENTS[s%size].zone)});as(r,s,{type:'s-agree'})});next(r);
  assert.equal(r.status,'reflection');assert(view(r,host).missions.flat().every(m=>m.done));assert.equal(view(r,host).events.length,5);assert.equal(view(r,actorFor(r,'demo-seat-0')).events[0].teams.length,1);
 }
});
test('delivery delay after completed distribution adds peer inventory review without removing deliveries',()=>{
 const r=make(6);seen(r);next(r);draw(r);next(r);roster(r);next(r);supply(r);const saved=JSON.stringify(r.shelter.map(t=>t.allocations));event(r);
 assert.equal(JSON.stringify(r.shelter.map(t=>t.allocations)),saved);assert.equal(incidentFor(r.shelter[0],3).item,undefined);
 for(const t of r.shelter){const b=t.team*r.size;confirm(r,b,3);assert.throws(()=>confirm(r,b,3));confirm(r,b+1,3)}assert(r.shelter.every(t=>shelterProgress(r,t.team,3).done));
});
test('older room without incidents is compatible and only own team event details render for participants',()=>{
 const r=make();for(const t of r.shelter)delete t.incidents;event(r);const ps=view(r,actorFor(r,'demo-seat-0'));
 assert.equal(ps.events[0].teams.length,1);assert.equal(ps.shelter.length,1);assert.match(renderShelter(ps,{seat:0,phase:0}),/余震が発生/);
 assert.match(renderShelter(view(r,host),{seat:0}),/イベント発生済み/);assert.match(storyMarkup(0),/その朝/);assert.match(guideMarkup(),/60分/);assert.equal(INCIDENTS.length,5);
});
