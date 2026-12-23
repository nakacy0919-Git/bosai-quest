import test from 'node:test';
import assert from 'node:assert/strict';
import {handleMessage,allowMessage,MAX_MESSAGE_BYTES} from '../src/protocol.js';
import {makeRoom,addPlayer,view,actorFor,apply,token} from '../public/engine.js';
function fixture(){
 let room;const packets=[];const io={id:'TEST1234',load:()=>room,save:r=>{room=r},attach:()=>{},broadcast:()=>{},send:p=>packets.push(p)};
 return {packets,room:()=>room,send:(s,a)=>handleMessage(io,s,typeof a==='string'?a:JSON.stringify(a))};
}
test('malformed and oversized WebSocket messages do not mutate state',async()=>{
 const f=fixture(),s={};for(const bad of ['null','[]','42','{"type":2}','x'.repeat(MAX_MESSAGE_BYTES+1),'{"type":"a","name":"'+ 'あ'.repeat(1400)+'"}'])await f.send(s,bad);
 assert.equal(f.room(),undefined);assert.equal(f.packets.length,6);assert(f.packets.every(p=>p.type==='error'));
 await f.send(s,{type:'create',token:'x'.repeat(101),teams:2,size:3});assert.equal(f.room(),undefined);
});
test('join credentials are distinct from host and cannot switch authenticated sessions',async()=>{
 const f=fixture(),h={},p={},hostToken=token(),pt=token();await f.send(h,{type:'create',teams:2,size:3,token:hostToken});
 await f.send({}, {type:'join',token:hostToken,seat:0,team:0,size:3});assert.equal(Object.keys(f.room().players).length,0);
 await f.send(p,{type:'join',token:pt,seat:0,team:0,size:3});assert.equal(p.token,pt);
 await f.send(p,{type:'resume',token:hostToken});assert.equal(p.token,pt);
 await f.send(p,{type:'remove-seat',seat:0});assert.equal(Object.keys(f.room().players).length,1);
 await f.send(h,{type:'remove-seat',seat:0});assert.equal(Object.keys(f.room().players).length,0);
 assert.throws(()=>actorFor(f.room(),pt));
 await f.send({}, {type:'resume',token:pt});assert.equal(f.packets.at(-1).type,'error');
 await f.send({}, {type:'join',token:token(),seat:0,team:0,size:3});assert.equal(Object.keys(f.room().players).length,1);
});
test('revocation is lobby-only and cannot remove shared team credentials',()=>{
 const r=makeRoom({mode:'shelter',rehearsal:true,teams:2,size:3});apply(r,{host:true},{type:'start'});
 assert.throws(()=>apply(r,{host:true},{type:'remove-seat',seat:0}));assert.equal(Object.keys(r.players).length,6);
 const h=makeRoom({mode:'shelter',hybrid:true,teams:2,size:3,rehearsal:true});assert.throws(()=>apply(h,{host:true},{type:'remove-seat',seat:0}));
});
test('rate limiting permits normal class bursts but rejects sustained excess per socket',()=>{
 const b={};for(let i=0;i<80;i++)assert(allowMessage(b,0));assert(!allowMessage(b,0));assert(allowMessage(b,1000));assert(allowMessage({},0));
});
test('delivered individual state excludes host credentials and other teams private data',()=>{
 const r=makeRoom({mode:'shelter',teams:2,size:3,rehearsal:true});const p=view(r,actorFor(r,'demo-seat-0'));const serialized=JSON.stringify(p);
 assert(!serialized.includes(r.hostToken));assert.equal(p.shelter.length,1);assert(p.shelter[0].supportCards.every(c=>c.owner===0));
 assert(!serialized.includes(r.shelter[1].supportCards[0].code));
});
