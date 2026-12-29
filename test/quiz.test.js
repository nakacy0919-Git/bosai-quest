import test from 'node:test';
import assert from 'node:assert/strict';
import {BANK,TOPICS,LEVELS,SOURCES,byId,plain,rubyParts,pool,deckFor} from '../public/quiz-bank.js';
import {makeQuiz,quizSettings,actor,joinQuiz,quizAction,quizView,refreshQuiz} from '../public/quiz-engine.js';
import {handleQuiz} from '../src/quiz-protocol.js';
const all=TOPICS.map(t=>t.id),settings={level:'mixed',topics:all,count:10,duration:180},host='h'.repeat(48),p1='a'.repeat(48),p2='b'.repeat(48);
function fixture(overrides={}){const r=makeQuiz('01234567',host,{...settings,...overrides},0,()=>.42);joinQuiz(r,p1,'A');joinQuiz(r,p2,'B');return r}
test('176 distinct questions, eleven topics and two levels, four unique choices, valid sources and all kanji annotated',()=>{
 assert.equal(BANK.length,176);assert.equal(new Set(BANK.map(q=>q.id)).size,176);assert.equal(new Set(BANK.map(q=>plain(q.prompt))).size,176);
 for(const t of TOPICS)for(const l of LEVELS)assert.equal(pool(l.id,[t.id]).length,['maps','health','recovery'].includes(t.id)?2:['town','global'].includes(t.id)?5:12);
 for(const q of BANK){assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert(q.correct>=0&&q.correct<=3);assert.match(SOURCES[q.source].url,/^https:\/\//);for(const s of [q.prompt,...q.choices,q.explanation]){assert(!rubyParts(s).some(p=>!p.reading&&/\p{Script=Han}/u.test(p.text)),q.id+' '+s);assert(!/[{}|]/.test(plain(s)),q.id)}}
});
test('filtered decks are unique, balanced across requested topics/levels, shuffle options while keeping correct answer',()=>{
 for(const l of ['basic','advanced','mixed'])for(const topics of [[all[0]],all]){const n=pool(l,topics).length,d=deckFor(l,topics,n,()=>.1);assert.equal(d.length,n);assert.equal(new Set(d.map(x=>x.id)).size,n);for(const v of d){assert.deepEqual([...v.order].sort(),[0,1,2,3]);assert(topics.includes(byId[v.id].topic));assert(l==='mixed'||byId[v.id].level===l)}}
 const mix=deckFor('mixed',all,12,()=>.4);assert.equal(new Set(mix.map(x=>byId[x.id].topic+byId[x.id].level)).size,12);
});
test('only host controls, answer keys withheld, answer once and reveal after server grading',()=>{
 const r=fixture(),h=actor(r,host),a=actor(r,p1),b=actor(r,p2);
 assert.throws(()=>quizAction(r,a,{type:'start'},0));quizAction(r,h,{type:'start'},0);
 let v=quizView(r,a,1);assert(!('correct'in v.question));assert(!('explanation'in v.question));assert(!JSON.stringify(v).includes(host));assert(!JSON.stringify(v).includes(p2));
 assert(!('question'in quizView(r,h,1)));const correct=r.deck[0].order.indexOf(byId[r.deck[0].id].correct);
 assert.throws(()=>quizAction(r,a,{type:'answer',cursor:1,questionId:v.question.id,choice:correct},1));
 quizAction(r,a,{type:'answer',cursor:0,questionId:v.question.id,choice:correct},1);v=quizView(r,a,2);assert.equal(v.own.score,100);assert.equal(v.question.correct,correct);assert(v.question.explanation);assert(!('correct'in quizView(r,b,2).question));assert.throws(()=>quizAction(r,a,{type:'answer',cursor:0,questionId:v.question.id,choice:correct},2));
 quizAction(r,a,{type:'next',cursor:0,questionId:v.question.id},3);assert.equal(quizView(r,a,3).own.cursor,1);assert.equal(quizView(r,b,3).own.cursor,0);
});
test('pause, extend, resume, deadline and finished review',()=>{
 const r=fixture(),h=actor(r,host),a=actor(r,p1);quizAction(r,h,{type:'start'},0);quizAction(r,h,{type:'pause'},1000);assert.throws(()=>quizAction(r,a,{type:'answer',cursor:0,questionId:r.deck[0].id,choice:0},1500));quizAction(r,h,{type:'extend',seconds:30},2000);quizAction(r,h,{type:'resume-time'},3000);assert.equal(r.deadline,212000);assert(refreshQuiz(r,212000));assert.equal(r.phase,'finished');assert.equal(quizView(r,h,212000).review.length,10);
});
test('all players finish independently and score equally for equal accuracy',()=>{
 const r=fixture({count:5,duration:0}),h=actor(r,host);quizAction(r,h,{type:'start'},0);
 for(const t of [p1,p2])for(let i=0;i<5;i++){const who=actor(r,t),q=r.deck[i];quizAction(r,who,{type:'answer',cursor:i,questionId:q.id,choice:q.order.indexOf(byId[q.id].correct)},i+1);quizAction(r,who,{type:'next',cursor:i,questionId:q.id},i+1)}
 assert.equal(r.phase,'finished');assert.deepEqual(quizView(r,h,10).players.map(x=>x.score),[500,500]);assert.equal(quizView(r,actor(r,p1),10).review.length,5);
});
test('validation, capacity, name duplication, lobby-only removal and revocation',()=>{
 assert.throws(()=>quizSettings({...settings,count:177}));assert.throws(()=>quizSettings({...settings,topics:['unknown']}));assert.throws(()=>quizSettings({...settings,topics:['prepare','prepare']}));assert.throws(()=>quizSettings({...settings,duration:-1}));
 const r=fixture();assert.throws(()=>joinQuiz(r,'c','A'));assert.throws(()=>joinQuiz(r,host,'fake'));for(let i=2;i<40;i++)joinQuiz(r,'t'+i,'player'+i);assert.throws(()=>joinQuiz(r,'new','new'));
 quizAction(r,actor(r,host),{type:'remove',slot:0});assert.throws(()=>actor(r,p1));joinQuiz(r,'new','new');quizAction(r,actor(r,host),{type:'start'});assert.throws(()=>joinQuiz(r,'late','late'));assert.throws(()=>quizAction(r,actor(r,host),{type:'remove',slot:1}));
});
test('protocol authentication, session isolation, malformed payload, no answer key or credentials in player view',async()=>{
 let room;const packets=[],views=[];const io={id:'12345678',load:()=>room,save:r=>room=r,attach:()=>{},send:p=>packets.push(p),broadcast:r=>views.push(quizView(r,actor(r,host)))};
 const h={},p={};const send=(session,msg)=>handleQuiz(io,session,typeof msg==='string'?msg:JSON.stringify(msg));
 await send(h,{type:'create',token:'bad',settings});assert(!room);
 await send(h,{type:'create',token:host,settings});assert(room);
 await send(p,{type:'join',token:p1,name:'参加者'});assert.equal(p.token,p1);
 await send(p,{type:'resume',token:host});assert.equal(p.token,p1);assert.equal(packets.at(-1).type,'error');
 await send(p,{type:'start'});assert.equal(room.phase,'lobby');
 await send(h,{type:'start'});assert.equal(room.phase,'playing');
 await send(p,{type:'sync'});assert.equal(packets.at(-1).type,'state');assert(!('correct'in packets.at(-1).state.question));assert(!JSON.stringify(packets.at(-1)).includes(host));
 await send(p,'x'.repeat(5000));assert.equal(packets.at(-1).type,'error');
});
