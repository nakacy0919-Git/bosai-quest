import test from 'node:test';
import assert from 'node:assert/strict';
import {boardAction} from '../public/board.js';
import {makeRoom,view,apply,actorFor} from '../public/engine.js';
import {renderShelter} from '../public/shelter-ui.js';
test('board maps pointer and click choices to protocol actions; blocks aisle and medical zone for residents',()=>{
 const r={kind:'resident',seat:1};
 assert.deepEqual(boardAction(r,{kind:'zone',cell:5}),{type:'s-place',seat:1,cell:5});
 assert.equal(boardAction(r,{kind:'zone',cell:2}),null);
 assert.equal(boardAction(r,{kind:'zone',cell:8}),null);
 assert.equal(boardAction(r,{kind:'zone',cell:99}),null);
 assert.deepEqual(boardAction({kind:'facility',item:'受付'},{kind:'zone',cell:0}),{type:'s-facility',facility:'受付',cell:0});
 assert.equal(boardAction({kind:'facility',item:'受付'},{kind:'zone',cell:4}),null);
 assert.deepEqual(boardAction({kind:'supply',item:'毛布'},{kind:'recipient',seat:1}),{type:'s-allocate',item:'毛布',seat:1});
 assert.equal(boardAction({kind:'supply',item:'invalid'},{kind:'recipient',seat:1}),null);
});
test('all participant, host preview and reflection views render, private reflection excludes other teams',()=>{
 const r=makeRoom({mode:'shelter',rehearsal:true,teams:5,size:6}),host={host:true},actor=actorFor(r,'demo-seat-7');
 apply(r,host,{type:'start'});
 for(let i=0;i<5;i++){
  if(i)apply(r,host,{type:'next',confirm:true});
  const player=renderShelter(view(r,actor),{seat:7,phase:i,preview:false,rehearsal:false});
  assert.match(renderShelter(view(r,actor),{seat:7,phase:i,playerTab:"role"}),/portrait-1/);
  assert.match(player,/player-footer/);
  assert.match(renderShelter(view(r,host),{seat:7,phase:i,preview:true,rehearsal:true}),/s-preview-seat/);
  if(i===3)assert.match(player,/data-board-item="supply"/);
  if(i===4){assert.match(player,/data-board-item="facility"/);assert.match(player,/data-board-target="zone"/)}
 }
 apply(r,host,{type:'next',confirm:true});
 const report=renderShelter(view(r,host),{seat:0});
 assert.match(report,/exportReflection/);assert.match(report,/TEAM E/);
 const privateReport=renderShelter(view(r,actor),{seat:7});
 assert.doesNotMatch(privateReport,/exportReflection|TEAM E/);
});
