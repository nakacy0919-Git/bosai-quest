import test from 'node:test';import assert from 'node:assert/strict';
import {makeRoom,apply,actorFor,view,missionState,addPlayer} from '../public/engine.js';
import {qrMatrix} from '../public/qr.js';
test('all team sizes and 3 stages are solvable; no points',()=>{
 for(let teams=2;teams<=5;teams++)for(let size=3;size<=6;size++){
  const r=makeRoom({teams,size,rehearsal:true});const host={host:true};
  apply(r,host,{type:'start'});
  for(let stage=0;stage<3;stage++){
   for(let mission=0;mission<teams;mission++){
    const cs=r.cards.filter(c=>c.stage===stage&&c.mission===mission),p=cs[0];assert.equal(cs.length,size);
    for(const c of cs.slice(1)){apply(r,actorFor(r,'demo-seat-'+c.owner),{type:'offer',card:c.id,method:'gesture',confirmed:true});apply(r,actorFor(r,'demo-seat-'+p.owner),{type:'connect',problem:p.id,code:c.code,confirmed:true})}
    assert(missionState(r,stage,mission).ready);assert(!missionState(r,stage,mission).done);
    assert(cs.every(c=>c.team===p.team));assert.equal(new Set(cs.map(c=>c.owner)).size,size);
    const plan=r.plans.find(o=>o.stage===stage&&o.mission===mission);const actor=actorFor(r,'demo-seat-'+p.owner);
    assert.throws(()=>apply(r,actor,{type:'resolve',problem:p.id,choice:plan.options.find(o=>!o.correct).key,confirmed:true}));
    apply(r,actor,{type:'resolve',problem:p.id,choice:plan.options.find(o=>o.correct).key,confirmed:true});
    assert(missionState(r,stage,mission).done);
   }
   apply(r,host,{type:'next'});
  }
  assert.equal(r.status,'reflection');apply(r,host,{type:'finish'});assert.equal(r.status,'finished');
 }
});
test('server authorization, card privacy and incorrect matching',()=>{
 const r=makeRoom({teams:3,size:5,rehearsal:true});const a=actorFor(r,'demo-seat-0');const p=r.cards.find(c=>c.stage===0&&c.owner===0),c=r.cards.find(c=>c.stage===0&&c.mission===0&&c.role===1);
 assert.throws(()=>apply(r,a,{type:'start'}));apply(r,{host:true},{type:'start'});
 assert.equal(view(r,a).cards.length,1);assert.equal(view(r,{host:true}).cards.length,45);assert(!JSON.stringify(view(r,a)).includes(c.code));
 assert.throws(()=>apply(r,a,{type:'offer',card:c.id,method:'gesture',confirmed:true}));assert.throws(()=>apply(r,a,{type:'connect',problem:p.id,code:c.code,confirmed:true}));
 apply(r,actorFor(r,'demo-seat-'+c.owner),{type:'offer',card:c.id,method:'gesture',confirmed:true});assert.throws(()=>apply(r,actorFor(r,'demo-seat-'+c.owner),{type:'connect',problem:p.id,code:c.code,confirmed:true}));
 apply(r,a,{type:'connect',problem:p.id,code:c.code,confirmed:true});assert.throws(()=>apply(r,a,{type:'connect',problem:p.id,code:c.code,confirmed:true}));
 assert.throws(()=>apply(r,{host:true},{type:'next'}));apply(r,{host:true},{type:'next',confirm:true});assert.equal(r.stage,1);
});
test('room seat uniqueness, capacity and start guard',()=>{
 const r=makeRoom({teams:2,size:3});assert.throws(()=>apply(r,{host:true},{type:'start'}));
 addPlayer(r,{seat:0,name:'P',playerToken:'testtoken1'});assert.throws(()=>addPlayer(r,{seat:0,name:'Q',playerToken:'testtoken2'}));assert.throws(()=>addPlayer(r,{seat:6,name:'Q'}))
});
test('QR matrix deterministic version 1',()=>{const m=qrMatrix('AB23CD');assert.equal(m.length,21);assert(m.every(r=>r.length===21));assert.equal(m[0][0],true);assert.equal(m[1][1],false);assert.notDeepEqual(m,qrMatrix('ZZ23CD'))});
test('both decks and advanced mode: all missions solvable, balanced hands, wrong matches rejected',()=>{
 for(let teams=2;teams<=5;teams++)for(let size=3;size<=6;size++)for(const [pack,waves] of [[0,1],[1,1],[0,2]]){
  const r=makeRoom({teams,size,pack,waves,rehearsal:true}),h={host:true};apply(r,h,{type:'start'});
  for(let stage=0;stage<3;stage++){
   const cards=r.cards.filter(c=>c.stage===stage);
   assert.equal(cards.length,teams*size*waves);assert.equal(new Set(cards.map(c=>c.code)).size,cards.length);
   assert.equal(new Set(cards.map(c=>c.id)).size,cards.length);
   for(let seat=0;seat<teams*size;seat++){
    const v=view(r,actorFor(r,'demo-seat-'+seat));
    assert.equal(v.cards.length,waves);
    for(const c of v.cards){if(c.role>0){assert.equal(c.mission,undefined);assert.equal(c.code,undefined)}else if(c.language!=='日本語'){assert.equal(c.interpretation,undefined);assert.equal(c.need,undefined);assert.equal(c.title,'Resident message');assert(c.profile.secret);assert(c.profile.words.length||c.profile.mode==='normal')}}
   }
   const p=cards.find(c=>c.role===0),wrong=cards.find(c=>c.role>0&&c.mission!==p.mission);
   apply(r,actorFor(r,'demo-seat-'+wrong.owner),{type:'offer',card:wrong.id,method:'gesture',confirmed:true});
   assert.throws(()=>apply(r,actorFor(r,'demo-seat-'+p.owner),{type:'connect',problem:p.id,code:wrong.code,confirmed:true}));
   for(let mission=0;mission<teams*waves;mission++){
    const cs=cards.filter(c=>c.mission===mission),p=cs[0];assert.equal(cs.length,size);
    for(const c of cs.slice(1)){apply(r,actorFor(r,'demo-seat-'+c.owner),{type:'offer',card:c.id,method:'gesture',confirmed:true});apply(r,actorFor(r,'demo-seat-'+p.owner),{type:'connect',problem:p.id,code:c.code,confirmed:true})}
    assert(missionState(r,stage,mission).ready);assert(!missionState(r,stage,mission).done);
    assert(cs.every(c=>c.team===p.team));assert.equal(new Set(cs.map(c=>c.owner)).size,size);
    const plan=r.plans.find(o=>o.stage===stage&&o.mission===mission);const actor=actorFor(r,'demo-seat-'+p.owner);
    assert.throws(()=>apply(r,actor,{type:'resolve',problem:p.id,choice:plan.options.find(o=>!o.correct).key,confirmed:true}));
    apply(r,actor,{type:'resolve',problem:p.id,choice:plan.options.find(o=>o.correct).key,confirmed:true});
    assert(missionState(r,stage,mission).done);
   }
   assert(view(r,h).missions[stage].every(m=>m.done));apply(r,h,{type:'next'});
  }
  assert.equal(r.status,'reflection');assert(r.connections.every(c=>c.method==='gesture'));
 }
});

test('limited communication and private resident details; no cross-team or unconfirmed connections',()=>{
 const r=makeRoom({teams:5,size:5,rehearsal:true}),h={host:true};apply(r,h,{type:'start'});
 const p=r.cards.find(c=>c.stage===0&&c.mission===2&&c.role===0),c=r.cards.find(c=>c.stage===0&&c.mission===2&&c.role===1),a=actorFor(r,'demo-seat-'+p.owner),b=actorFor(r,'demo-seat-'+c.owner);
 assert.equal(view(r,a).cards[0].profile.mode,'visual');assert.equal(view(r,b).cards[0].profile,undefined);
 assert.throws(()=>apply(r,b,{type:'offer',card:c.id,method:'speech'}));
 apply(r,b,{type:'offer',card:c.id,method:'speech',confirmed:true});
 assert.throws(()=>apply(r,a,{type:'connect',problem:p.id,code:c.code,confirmed:true}));
 apply(r,b,{type:'offer',card:c.id,method:'drawing',confirmed:true});
 assert.throws(()=>apply(r,a,{type:'connect',problem:p.id,code:c.code}));
 apply(r,a,{type:'connect',problem:p.id,code:c.code,confirmed:true});
 const nep=r.cards.find(c=>c.stage===0&&c.mission===3&&c.role===0);
 assert.equal(view(r,actorFor(r,'demo-seat-'+nep.owner)).cards[0].language,'नेपाली');
 assert(r.connections.every(x=>x.from===x.to));
});
