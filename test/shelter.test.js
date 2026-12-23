import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRoom,apply,view,actorFor} from '../public/engine.js';
import {RESIDENTS,ROSTER_FIELDS,ZONES,shelterProgress,LAYOUT_FACILITY_RULES} from '../public/shelter.js';
const make=(size=5)=>makeRoom({mode:'shelter',teams:5,size,rehearsal:true});
const host={host:true};
const as=(r,s,a)=>apply(r,actorFor(r,'demo-seat-'+s),a);
function confirmSeen(r){for(const t of r.shelter)for(const c of t.supportCards)as(r,c.target,{type:'s-link-support',code:c.code})}
test('all 5 stages complete for every class size; drawing, confirmed roster, limited stock and layout carry forward',()=>{
 for(const size of [3,4,5,6]){
  const r=make(size);apply(r,host,{type:'start'});confirmSeen(r);
  apply(r,host,{type:'next'});
  for(const t of r.shelter)for(let i=0;i<2;i++){const p=t.picto[i];as(r,p.owner,{type:'s-draw',index:i,strokes:[[[5,5],[90,90]]]});as(r,t.team*size+(i+1)%size,{type:'s-guess',index:i,label:p.label})}
  apply(r,host,{type:'next'});
  for(let i=0;i<r.size*r.teams;i++){const p=RESIDENTS[i%size],peer=Math.floor(i/size)*size+(i%size+1)%size;as(r,peer,{type:'s-roster',seat:i,fields:p});as(r,i,{type:'s-confirm-roster'})}
  apply(r,host,{type:'next'});
  for(let i=0;i<r.size*r.teams;i++){const t=r.shelter[Math.floor(i/size)],p=RESIDENTS[i%size];if(t.stock[p.need]===t.allocations.filter(a=>a.item===p.need).length)as(r,i,{type:'s-request',item:p.need});as(r,i,{type:'s-allocate',seat:i,item:p.need});as(r,i,{type:'s-receive',item:p.need})}
  apply(r,host,{type:'next'});apply(r,host,{type:'event'});
  for(let i=0;i<r.size*r.teams;i++){as(r,i,{type:'s-place',seat:i,cell:ZONES.indexOf(RESIDENTS[i%size].zone)});as(r,i,{type:'s-agree'})}
  for(const t of r.shelter){for(const [facility,rule] of Object.entries(LAYOUT_FACILITY_RULES))as(r,t.team*size,{type:'s-facility',facility,cell:rule.cells[0]});as(r,t.team*size,{type:'s-event'});assert.equal(shelterProgress(r,t.team,4).done,true)}
  apply(r,host,{type:'next'});assert.equal(r.status,'reflection');assert(view(r,host).missions.flat().every(m=>m.done));assert(r.shelter[0].roster[0].confirmed);assert(r.shelter[0].picto[0].verifiedBy!==null)
 }
});
test('player cannot view another team, guess own sign, impersonate roster owner or overdraw stock',()=>{
 const r=make();apply(r,host,{type:'start'});assert.throws(()=>as(r,0,{type:'s-seen',seat:5,confirmed:true}));assert.throws(()=>as(r,0,{type:'s-seen',seat:0,confirmed:true}));assert.throws(()=>apply(r,host,{type:'next'}));confirmSeen(r);apply(r,host,{type:'next'});const p=r.shelter[0].picto[0];as(r,0,{type:'s-draw',index:0,strokes:[[[1,1],[2,2]]]});assert.throws(()=>as(r,0,{type:'s-guess',index:0,label:p.label}));const v=view(r,actorFor(r,'demo-seat-2'));assert.equal(v.shelter.length,1);assert.equal(v.shelter[0].picto[0].label,undefined);assert(!JSON.stringify(v).includes('demo-seat'));as(r,2,{type:'s-guess',index:0,label:p.label});apply(r,host,{type:'next',confirm:true});assert.throws(()=>as(r,0,{type:'s-roster',seat:0,fields:RESIDENTS[0]}));as(r,1,{type:'s-roster',seat:0,fields:{...RESIDENTS[0],need:'毛布'}});assert.throws(()=>as(r,0,{type:'s-confirm-roster'}));as(r,1,{type:'s-roster',seat:0,fields:RESIDENTS[0]});as(r,0,{type:'s-confirm-roster'});apply(r,host,{type:'next',confirm:true});assert.throws(()=>as(r,0,{type:'s-allocate',seat:1,item:'毛布'}));as(r,0,{type:'s-allocate',seat:0,item:RESIDENTS[0].need});assert.throws(()=>as(r,0,{type:'s-allocate',seat:0,item:RESIDENTS[0].need}));as(r,0,{type:'s-receive',item:RESIDENTS[0].need});apply(r,host,{type:'next',confirm:true});assert.throws(()=>as(r,0,{type:'s-place',seat:0,cell:2}));assert.throws(()=>as(r,0,{type:'s-facility',facility:'受付',cell:2}));assert.deepEqual(Object.keys(r.shelter[0].roster[0].fields),ROSTER_FIELDS);
});

test('mission one requires accurate peer interview, no self-confirmation or duplicate progress',()=>{
 const r=make(3);for(const t of r.shelter){delete t.supportCases;delete t.supportCards}apply(r,host,{type:'start'});const p=RESIDENTS[0],a={type:'s-seen',seat:0,confirmed:true,method:'gesture',need:p.need,skill:p.skill,code:r.shelter[0].peerCodes[0]};
 assert.throws(()=>as(r,0,a));assert.throws(()=>as(r,1,{...a,code:r.shelter[0].peerCodes[1]}));assert.throws(()=>as(r,1,{...a,code:r.shelter[1].peerCodes[0]}));assert.throws(()=>as(r,1,{...a,code:undefined}));assert.equal(view(r,actorFor(r,'demo-seat-0')).peerCode,a.code);assert.equal(view(r,actorFor(r,'demo-seat-1')).shelter[0].peerCodes,undefined);assert(!JSON.stringify(view(r,actorFor(r,'demo-seat-1'))).includes(a.code));assert.throws(()=>as(r,1,{...a,skill:'受付・記録'}));assert.throws(()=>as(r,1,{...a,need:undefined}));assert.throws(()=>as(r,1,{...a,method:''}));assert.equal(shelterProgress(r,0,0).connected,0);
 as(r,1,a);as(r,2,a);assert.equal(shelterProgress(r,0,0).connected,1);assert(!shelterProgress(r,0,0).done);
 for(let i=1;i<3;i++)as(r,0,{...a,seat:i,need:RESIDENTS[i].need,code:r.shelter[0].peerCodes[i],skill:RESIDENTS[i].skill});
 assert(shelterProgress(r,0,0).done);assert(!shelterProgress(r,1,0).done);
});

test('multi-card support: 2 or 3 distinct providers, wrong/duplicate/self/cross-team QR rejected, partial progress and private cards',()=>{
 for(const size of [3,4,5,6]){
  const r=make(size);apply(r,host,{type:'start'});const t=r.shelter[0],c=t.supportCases[0],supports=t.supportCards.filter(x=>x.target===0);
  assert.equal(supports.length,size===3?2:3);assert.equal(new Set(supports.map(x=>x.owner)).size,c.required);assert(supports.every(x=>x.owner!==0));
  const v=view(r,actorFor(r,'demo-seat-0'));assert(v.shelter[0].supportCards.every(x=>x.owner===0));assert(!JSON.stringify(v).includes(supports[0].code));assert.equal(v.shelter[0].supportCases[1].problem,undefined);
  assert.throws(()=>as(r,0,{type:'s-link-support',code:r.shelter[1].supportCards[0].code}));assert.throws(()=>as(r,0,{type:'s-link-support',code:t.supportCards.find(x=>x.owner===0).code}));
  assert.throws(()=>as(r,0,{type:'s-seen',seat:1,confirmed:true}));
  as(r,0,{type:'s-link-support',code:supports[0].code});assert.equal(shelterProgress(r,0,0).connected,0);assert.throws(()=>as(r,0,{type:'s-link-support',code:supports[0].code}));
  for(const card of supports.slice(1))as(r,0,{type:'s-link-support',code:card.code});
  assert.equal(shelterProgress(r,0,0).connected,1);assert(c.resolved);assert.equal(c.linked.length,c.required);assert(c.linked.every(x=>x.title&&x.detail));assert(t.seen[0]);assert(view(r,actorFor(r,'demo-seat-1')).shelter[0].supportCases[0].resolved);
  for(const card of t.supportCards.filter(x=>!x.used))as(r,card.target,{type:'s-link-support',code:card.code});
  assert(shelterProgress(r,0,0).done);assert(!shelterProgress(r,1,0).done);
 }
});
