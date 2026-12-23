import test from 'node:test';
import assert from 'node:assert/strict';
import {roomCode,token,actorFor,makeRoom,view,apply,ROOM_CODE_PATTERN} from '../public/engine.js';
import {handleMessage} from '../src/protocol.js';
import {reviewRoom,reviewApply,reviewView,demoMission,stageNames} from '../public/review-model.js';
import {renderShelter} from '../public/shelter-ui.js';
import {renderLobby} from '../public/lobby-ui.js';
import {SHELTER_STAGES} from '../public/shelter.js';
test('numeric room codes preserve leading zeros and legacy rooms remain readable',()=>{
 for(let i=0;i<1000;i++)assert.match(roomCode(),/^\d{8}$/);
 assert(ROOM_CODE_PATTERN.test('00123456'));assert(ROOM_CODE_PATTERN.test('BQ85PK'));assert(!ROOM_CODE_PATTERN.test('01234/x'));
});
test('server controls seat assignment, only exposes availability, and supports host corrections',async()=>{
 let room;const packets=[];const io={id:'00123456',load:()=>room,save:r=>{room=r},attach:()=>{},broadcast:()=>{},send:p=>packets.push(p)};
 const send=(s,a)=>handleMessage(io,s,JSON.stringify(a));
 const h={},hostToken=token();await send(h,{type:'create',token:hostToken,teams:2,size:2,mode:'shelter'});
 const p1={},p2={},t1=token(),t2=token();
 await send(p1,{type:'join',team:1,name:'テスト一',token:t1});await send(p2,{type:'join',team:1,name:'テスト二',token:t2});
 const seats=Object.values(room.players).map(p=>p.seat).sort();assert.deepEqual(seats,[2,3]);
 await send({}, {type:'room-info'});const info=packets.at(-1);assert.equal(info.type,'room-info');assert.deepEqual(info.room.available,[2,0]);assert(!JSON.stringify(info).includes(t1));assert(!JSON.stringify(info).includes('テスト'));
 await send({}, {type:'join',team:1,name:'満員',token:token()});assert.equal(packets.at(-1).type,'error');assert.equal(Object.keys(room.players).length,2);
 const first=actorFor(room,t1).seat;await send(p2,{type:'rename-seat',seat:first,name:'不正'});assert.equal(actorFor(room,t1).name,'テスト一');
 await send(h,{type:'rename-seat',seat:first,name:'修正版'});assert.equal(actorFor(room,t1).name,'修正版');
 await send(h,{type:'remove-seat',seat:first});assert.throws(()=>actorFor(room,t1));
 const replacement=token();await send({}, {type:'join',team:0,name:'再参加',token:replacement});assert.equal(actorFor(room,replacement).team,0);
 await send({}, {type:'resume',token:t1});assert.equal(packets.at(-1).type,'error');
 const lobby=renderLobby(view(room,{host:true}),SHELTER_STAGES,{shelter:true});assert.match(lobby,/00123456/);assert.match(lobby,/renameSeat/);assert.match(lobby,/removeSeat/);assert.match(lobby,/lobby-mission-art/);
});
test('paper team reset rotates credentials and allows fresh registration',async()=>{
 const r=makeRoom({teams:2,size:2,mode:'shelter',hybrid:true,rehearsal:true});const old=r.teamKeys[0];
 assert.throws(()=>apply(r,actorFor(r,old),{type:'reset-team',team:0}));
 apply(r,{host:true},{type:'reset-team',team:0});assert.notEqual(r.teamKeys[0],old);assert.throws(()=>actorFor(r,old));assert.equal(Object.keys(r.players).length,2);
});
test('two-player teams solve every shelter mission and event in each scenario and participation method',()=>{
 for(const hybrid of [false,true])for(const scenarioMode of ['standard','varied','challenge'])for(let attempt=0;attempt<5;attempt++){
  const r=reviewRoom({teams:5,size:2,mode:'shelter',hybrid,scenarioMode});
  for(const team of r.shelter){assert(team.supportCases.every(c=>c.required===1));assert(team.supportCards.every(c=>c.owner!==c.target));}
  reviewApply(r,'host',{type:'start'});
  for(let i=0;i<stageNames(r).length;i++){reviewApply(r,'host',{type:'event'});demoMission(r);assert(reviewView(r,'host').missions[r.stage].every(m=>m.done));reviewApply(r,'host',{type:'next'});}
  assert.equal(r.status,'reflection');const result=reviewView(r,'host');assert(result.missions.flat().every(m=>m.done));assert(result.events.every(e=>e.teams.every(t=>t.resolved)));
 }
});
test('two-player classic game completes with all difficulty presets',()=>{
 for(const [pack,waves] of [[0,1],[1,1],[0,2]]){const r=reviewRoom({teams:5,size:2,mode:'classic',pack,waves});reviewApply(r,'host',{type:'start'});for(let i=0;i<stageNames(r).length;i++){demoMission(r);assert(reviewView(r,'host').missions[r.stage].every(m=>m.done));reviewApply(r,'host',{type:'next'});}assert.equal(r.status,'reflection');}
});
test('four independent player pages render without exposing peer QR codes',()=>{
 const r=reviewRoom({teams:2,size:2,mode:'shelter'});reviewApply(r,'host',{type:'start'});const s=reviewView(r,'seat:0');
 const pages=['role','progress','mission','support'].map(playerTab=>renderShelter(s,{seat:0,playerTab}));
 for(const page of pages){for(const tab of ['role','progress','mission','support'])assert(page.includes('data-tab="'+tab+'"'));}
 assert.match(pages[0],/portrait-/);assert.match(pages[2],/困りごと/);assert.match(pages[3],/支援カード/);
 const other=r.shelter[0].supportCards.find(c=>c.owner!==0).code;assert(pages.every(page=>!page.includes(other)));
});
