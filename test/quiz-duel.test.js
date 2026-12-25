import test from 'node:test';
import assert from 'node:assert/strict';
import {makeDuel,duelAction,duelQuestion,duelRemaining,tickDuel,duelWinner,duelReview} from '../public/quiz-duel.js';
import {TOPICS} from '../public/quiz-bank.js';
const config={level:'mixed',topics:TOPICS.map(t=>t.id),count:5,duration:180};
const create=(c={})=>makeDuel({...config,...c});
const start=(s)=>{assert.equal(duelAction(s,{type:'ready',slot:0},1000),true);assert.equal(s.phase,'ready');assert.equal(duelAction(s,{type:'ready',slot:1},2000),true);assert.equal(s.phase,'playing')};
const input=(s,slot,type,choice)=>({type,slot,cursor:s.players[slot].cursor,id:duelQuestion(s,slot)?.id,choice});
test('tabletop requires both ready and uses equal question sets with different starting questions',()=>{
 const s=create();assert.deepEqual(s.players[0].deck.map(x=>x.id).sort(),s.players[1].deck.map(x=>x.id).sort());assert.notEqual(duelQuestion(s,0).id,duelQuestion(s,1).id);assert.equal(duelAction(s,input(s,0,'answer',0),500),false);start(s);assert.equal(s.deadline,182000);
});
test('two independent players can answer, learn, and advance without duplicate points',()=>{
 const s=create();start(s);const q=duelQuestion(s,0),a=input(s,0,'answer',q.correct),other=duelQuestion(s,1);assert.equal(duelAction(s,a,2100),true);assert.equal(duelAction(s,a,2101),false);assert.equal(s.players[0].correct,1);assert.equal(duelAction(s,input(s,1,'answer',(other.correct+1)%4),2102),true);assert.equal(s.players[1].correct,0);assert.equal(duelAction(s,input(s,0,'next'),2103),true);assert.equal(s.players[0].cursor,1);assert.equal(s.players[1].cursor,0);assert.equal(duelAction(s,a,2104),false);assert.equal(duelAction(s,input(s,0,'answer',8),2105),false);assert.equal(duelReview(s,0)[0].choice,q.correct);
});
test('pause freezes clock, prevents answers and resumes with time restored',()=>{
 const s=create();start(s);assert.equal(duelAction(s,{type:'pause'},3000),true);assert.equal(duelRemaining(s,5000),179000);assert.equal(duelAction(s,input(s,0,'answer',0),6000),false);assert.equal(duelAction(s,{type:'resume'},8000),true);assert.equal(s.deadline,187000);assert.equal(tickDuel(s,187000),true);assert.equal(s.phase,'finished');assert.equal(duelWinner(s),null);
});
test('unlimited time, one player finishes independently and results reflect accuracy',()=>{
 const s=create({duration:0});start(s);for(const slot of [0,1]){for(let i=0;i<5;i++){const q=duelQuestion(s,slot);assert.equal(duelAction(s,input(s,slot,'answer',slot?q.correct:(q.correct+1)%4),3000+i*2),true);assert.equal(duelAction(s,input(s,slot,'next'),3001+i*2),true)}if(!slot)assert.equal(s.phase,'playing')};assert.equal(s.phase,'finished');assert.equal(duelWinner(s),1);assert.equal(s.players[1].correct,5);assert.equal(duelReview(s,1).length,5);
});
