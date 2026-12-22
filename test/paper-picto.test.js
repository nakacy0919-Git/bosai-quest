import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRoom,apply,view,actorFor} from '../public/engine.js';
import {paperReceipt,isPaperReceipt,packStrokes} from '../public/picto-model.js';
import {renderShelter} from '../public/shelter-ui.js';
test('physical pictogram is acknowledged by a different teammate and remains in the shelter record',()=>{
 const r=makeRoom({id:'PAPERX',mode:'shelter',teams:2,size:5,hybrid:true,rehearsal:true});
 const host={host:true}; apply(r,host,{type:'start'});apply(r,host,{type:'next',confirm:true});
 const t=r.shelter[0],p=t.picto[0],shared=actorFor(r,r.teamKeys[0]),other=actorFor(r,r.teamKeys[1]),owner=p.owner,peer=(owner+1)%5;
 const draw={type:'s-draw',asSeat:owner,index:0,strokes:paperReceipt()};
 assert.throws(()=>apply(r,other,draw));assert.throws(()=>apply(r,shared,{type:'s-guess',asSeat:peer,index:0,label:p.label}));
 apply(r,shared,draw);assert(isPaperReceipt(p.strokes));assert.equal(p.verifiedBy,null);
 assert.throws(()=>apply(r,shared,{type:'s-guess',asSeat:owner,index:0,label:p.label}));
 assert.throws(()=>apply(r,shared,{type:'s-guess',asSeat:peer,index:0,label:'invalid'}));
 const html=renderShelter(view(r,shared),{rehearsal:false,projection:false,preview:false,seat:peer,phase:1});
 assert.match(html,/紙の絵を見せてもらおう/);assert.match(html,/絵の意味を確認/);
 apply(r,shared,{type:'s-guess',asSeat:peer,index:0,label:p.label});assert.equal(p.verifiedBy,peer);
 assert.equal(view(r,host).missions[1][0].connected,1);
 assert.throws(()=>apply(r,shared,{type:'s-guess',asSeat:peer,index:0,label:p.label}));
 apply(r,host,{type:'next',confirm:true});assert(isPaperReceipt(r.shelter[0].picto[0].strokes));
});
test('paper receipt cannot be a digital pen tap',()=>{
 assert(isPaperReceipt(paperReceipt()));assert(!isPaperReceipt(null));assert(!isPaperReceipt(packStrokes([[[0,0]],[[100,100]]])));assert(!isPaperReceipt([[[0,0],[100,100]]]));
});
