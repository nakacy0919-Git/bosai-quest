import test from 'node:test';
import assert from 'node:assert/strict';
import {successCue,connectionGained} from '../public/celebration.js';
const row=(stage,counts=[0,0],required=[2,2])=>counts.map((connected,team)=>({stage,mission:team,team,title:'避難所ミッション',connected,required:required[team],done:connected===required[team]}));
const make=({role={team:0,seat:0},counts=[0,0],stage=0,revision=1,mode='shelter',status='running',id='room',connections=[],required=[2,2]}={})=>({id,mode,status,stage,revision,actor:role,missions:Array.from({length:5},(_,i)=>row(i,i===stage?counts:[0,0],required)),connections});
test('one confirmed task gives prominent step feedback and shows real progress',()=>{
 const cue=successCue(make(),make({counts:[1,0],revision:2}));
 assert.equal(cue.kind,'progress');assert.equal(cue.progress,1);assert.equal(cue.total,2);assert.equal(cue.number,'MISSION 01');
});
test('other teams do not trigger participant animation, host still gets progress',()=>{
 assert.equal(successCue(make(),make({counts:[0,1],revision:2})),null);
 const role={host:true};assert.equal(successCue(make({role}),make({role,counts:[0,1],revision:2})).kind,'progress');
 assert.equal(successCue(make({role}),make({role,counts:[0,1],revision:2}),{previewTeam:0}),null);
});
test('full team and all-host clear have different levels',()=>{
 assert.equal(successCue(make({counts:[1,0]}),make({counts:[2,0],revision:2})).kind,'team');
 const role={host:true};assert.equal(successCue(make({role,counts:[1,1]}),make({role,counts:[2,1],revision:2})).headline,'チームクリア！');
 assert.equal(successCue(make({role,counts:[2,1]}),make({role,counts:[2,2],revision:2})).kind,'all');
});
test('no success replay on initial state, same revision, room switch or chapter jump',()=>{
 const next=make({counts:[2,0],revision:2});
 assert.equal(successCue(null,next),null);assert.equal(successCue(next,next),null);
 assert.equal(successCue(make({id:'other'}),next),null);
 assert.equal(successCue(make({role:{team:0,seat:1}}),next),null);
 assert.equal(successCue(make({stage:1}),next),null);
 assert.equal(successCue(make({status:'lobby'}),next),null);
 assert.equal(successCue(make({counts:[2,0]}),make({counts:[1,0],revision:2})),null);
});
test('mission 5 only positive confirmed progress triggers a cue',()=>{
 const prev=make({stage:4,required:[9,9],counts:[4,2]});
 const next=make({stage:4,required:[9,9],counts:[5,2],revision:2});
 assert.equal(successCue(prev,next).number,'MISSION 05');assert.equal(successCue(prev,next).progress,5);
 assert.equal(successCue(prev,make({stage:4,required:[9,9],counts:[4,2],revision:2})),null);
});
test('classic links are not solved: only accepted resolution triggers clear',()=>{
 const prev=make({mode:'classic'}),linked=make({mode:'classic',counts:[1,0],revision:2,connections:[{from:0,to:0}]});
 assert.equal(successCue(prev,linked),null);assert.equal(connectionGained(prev,linked),true);
 assert.equal(successCue(linked,make({mode:'classic',counts:[2,0],revision:3})).kind,'team');
 assert.equal(connectionGained(prev,make({mode:'classic',revision:2,connections:[{from:1,to:1}]})),false);
});
test('past-stage completion during a later chapter is still announced',()=>{
 const prev=make({stage:3}),next=make({stage:3,revision:2});
 next.missions[2]=row(2,[1,0]);assert.equal(successCue(prev,next).number,'MISSION 03');
});

test('audio unlocks only when enabled and schedules a larger original fanfare for clear',async()=>{
 const {createCueAudio}=await import('../public/celebration.js');
 let enabled=false,contexts=0,notes=0;
 const param=()=>({value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}});
 const node=()=>({connect(){},disconnect(){}});
 const prior=globalThis.window;
 globalThis.window={AudioContext:class{
  constructor(){contexts++;this.state='running';this.currentTime=1;this.destination={}}
  createDynamicsCompressor(){return {...node(),threshold:param(),knee:param(),ratio:param()}}
  createGain(){return {...node(),gain:param()}}
  createOscillator(){return {...node(),frequency:param(),start(){notes++},stop(){}}}
 }};
 try{
  const cue=createCueAudio(()=>enabled);
  cue.unlock();cue.play('team');assert.equal(contexts,0);assert.equal(notes,0);
  enabled=true;cue.unlock();assert.equal(contexts,1);
  cue.play('progress');const step=notes;assert.ok(step>=4);
  cue.play('team');assert.ok(notes-step>step);
  enabled=false;cue.play('all');assert.equal(contexts,1);cue.stop();
 }finally{if(prior===undefined)delete globalThis.window;else globalThis.window=prior}
});
