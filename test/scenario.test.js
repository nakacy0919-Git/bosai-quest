import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRoom,apply,view,actorFor} from '../public/engine.js';
import {RESIDENTS,residentAt,ZONES,ZONE_CAPACITY,incidentDefinition,SCENARIO_MODES} from '../public/shelter.js';
import {renderShelter,eventPrompt} from '../public/shelter-ui.js';
const host={host:true};
const act=(r,s,a)=>apply(r,actorFor(r,'demo-seat-'+s),a);
const teamSeats=(r,t)=>Array.from({length:r.size},(_,i)=>t.team*r.size+i);
const next=r=>apply(r,host,{type:'next'});
const event=r=>apply(r,host,{type:'event'});
test('varied and challenge modes remain solvable for all team sizes across 80 independent rooms',()=>{
 const signatures=new Set();
 for(const mode of ['varied','challenge'])for(const size of [3,4,5,6])for(let n=0;n<10;n++){
  let r=makeRoom({mode:'shelter',scenarioMode:mode,teams:5,size,rehearsal:true});
  assert.equal(r.scenarioMode,mode);signatures.add(JSON.stringify(r.shelter.map(t=>t.roles)));
  for(const t of r.shelter){assert.equal(new Set(t.roles).size,size);assert(t.roles.every(i=>i>=0&&i<RESIDENTS.length))}
  const p=view(r,actorFor(r,'demo-seat-0'));assert.equal(p.resident.name,residentAt(r,0).name);assert.equal(p.shelter[0].roles,undefined);assert.equal(p.eventVariants,undefined);
  apply(r,host,{type:'start'});event(r);
  for(const t of r.shelter){const ss=teamSeats(r,t);for(let i=0;i<size;i++)act(r,ss[(i+1)%size],{type:'s-seen',seat:ss[i],confirmed:true,method:'gesture',need:residentAt(r,ss[i]).need,code:t.peerCodes[i],skill:residentAt(r,ss[i]).skill});for(let i=0;i<2;i++)act(r,ss[i],{type:'s-event',stage:0,confirmed:true})}next(r);event(r);
  for(const t of r.shelter)for(let i=0;i<t.picto.length;i++){const p=t.picto[i];act(r,p.owner,{type:'s-draw',index:i,strokes:[[[5,5],[90,90]]]});act(r,t.team*size+(i+1)%size,{type:'s-guess',index:i,label:p.label})}next(r);
  for(const t of r.shelter){const ss=teamSeats(r,t);for(let i=0;i<size;i++){act(r,ss[(i+1)%size],{type:'s-roster',seat:ss[i],fields:residentAt(r,ss[i])});act(r,ss[i],{type:'s-confirm-roster'})}}event(r);
  for(const t of r.shelter){const e=t.incidents[2];act(r,e.target,{type:'s-confirm-roster'});act(r,t.team*size+(e.target%size+1)%size,{type:'s-event',stage:2,confirmed:true})}next(r);event(r);
  for(const t of r.shelter)for(const s of teamSeats(r,t)){const item=residentAt(r,s).need;if(t.stock[item]===t.allocations.filter(a=>a.item===item).length)act(r,s,{type:'s-request',item});act(r,s,{type:'s-allocate',seat:s,item});act(r,s,{type:'s-receive',item})}next(r);event(r);
  for(const t of r.shelter){for(const s of teamSeats(r,t)){const z=residentAt(r,s).zone,cell=ZONES.findIndex((v,i)=>v===z&&Object.values(t.placements).filter(c=>c===i).length<ZONE_CAPACITY[i]);assert(cell>=0);act(r,s,{type:'s-place',seat:s,cell});act(r,s,{type:'s-agree'})}const s=t.team*size;act(r,s,{type:'s-facility',facility:'受付',cell:0});act(r,s,{type:'s-facility',facility:'救護・相談',cell:8});act(r,s,{type:'s-event',stage:4,confirmed:true})}next(r);
  assert(view(r,host).missions.flat().every(x=>x.done));assert(view(r,host).events.every(e=>e.teams.every(t=>t.resolved)));
  const serialized=JSON.parse(JSON.stringify(r));assert.equal(residentAt(serialized,0).name,residentAt(r,0).name);
 }
 assert(signatures.size>70);
});
test('variant text, hidden assignments, role portrait and scenario selectors stay consistent',()=>{
 const r=makeRoom({mode:'shelter',scenarioMode:'varied',teams:2,size:6,rehearsal:true});r.shelter[0].roles=[6,7,8,9,10,11];r.eventVariants[0]=1;
 apply(r,host,{type:'start'});event(r);
 const player=view(r,actorFor(r,'demo-seat-0'));
 assert.equal(player.events[0].title,incidentDefinition(0,1).title);
 assert.match(renderShelter(player,{seat:0}),/portrait-6/);
 assert.match(renderShelter(player,{seat:0}),/伊藤/);
 assert.match(eventPrompt(0,1),/連絡の行き違い/);
 assert(!JSON.stringify(player).includes('"roles"'));
 assert.throws(()=>makeRoom({mode:'shelter',scenarioMode:'bogus'}));
});
test('moving reception away invalidates resolved arrival event, and no hidden roster portrait before confirmation',()=>{
 const r=makeRoom({mode:'shelter',scenarioMode:'challenge',teams:2,size:6,rehearsal:true});
 apply(r,host,{type:'start'});r.stage=4;r.shelter[0].picto[0].verifiedBy=1;
 event(r);act(r,0,{type:'s-facility',facility:'受付',cell:0});act(r,0,{type:'s-event',stage:4});
 assert(r.shelter[0].incidents[4].resolved);
 act(r,0,{type:'s-facility',facility:'受付',cell:1});assert(!r.shelter[0].incidents[4].resolved);
 assert.match(renderShelter(view(r,actorFor(r,'demo-seat-0')),{seat:0}),/portrait--1/);
});
