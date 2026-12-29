import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {BANK,TOPICS,LANGUAGES,byId,hasTranslation,MULTILINGUAL_COUNT,localizeQuestion,pool,deckFor} from '../public/quiz-bank.js';
import {makePractice,practiceQuestion,practiceAction} from '../public/quiz-practice.js';
import {makeDuel,duelAction,duelQuestion,duelReview} from '../public/quiz-duel.js';
import {makeQuiz,quizSettings} from '../public/quiz-engine.js';
const topics=TOPICS.map(t=>t.id);
test('five-language set contains 56 complete questions covering every topic and level',()=>{
 assert.equal(MULTILINGUAL_COUNT,56);assert.equal(topics.length,11);assert.equal(LANGUAGES.length,5);
 for(const l of LANGUAGES){const p=pool('mixed',topics,l.id);assert.equal(p.length,l.id==='ja'?176:56);for(const t of topics)assert(p.some(q=>q.topic===t));}
 for(const q of BANK.filter(q=>hasTranslation(q.id)))for(const l of LANGUAGES.filter(l=>l.id!=='ja')){
  const localized=localizeQuestion(q,l.id);assert.notEqual(localized.prompt,q.prompt);assert.equal(localized.choices.length,4);assert.equal(new Set(localized.choices).size,4);assert(localized.explanation);assert(!localized.untranslated);
  const order=[2,0,3,1],scrambled={...q,choices:order.map(i=>q.choices[i]),correct:order.indexOf(q.correct)};
  const translated=localizeQuestion(scrambled,l.id);assert.equal(translated.choices[translated.correct],localized.choices[q.correct]);
  const publicQ={id:q.id,topic:q.topic,level:q.level,prompt:q.prompt,choices:scrambled.choices};
  const view=localizeQuestion(publicQ,l.id);assert(!('correct'in view));assert(!('explanation'in view));
 }
 assert(localizeQuestion(BANK[0],'en').untranslated);
});
test('visual question assets are available and explicitly marked as illustrative',()=>{
 const visual=BANK.filter(q=>q.media?.illustrative);assert.equal(visual.length,7);
 for(const q of visual){assert(existsSync(new URL('../public/'+q.media.src.replace(/^\.\//,''),import.meta.url)));assert.equal(q.media.stage,'question');}
});
test('review retries misses and adds a distinct related question; guards repeated and stale answers',()=>{
 const q=BANK.find(x=>hasTranslation(x.id)),p=makePractice([{...q,choice:(q.correct+1)%4}],'multi',()=>.4);
 assert.equal(p.missed,1);assert.equal(p.deck.length,2);assert.equal(p.deck[0].id,q.id);assert.notEqual(p.deck[1].id,q.id);assert.equal(byId[p.deck[1].id].topic,q.topic);
 const first=practiceQuestion(p);const msg={type:'answer',cursor:0,id:first.id,choice:first.correct};assert(practiceAction(p,msg));assert(!practiceAction(p,msg));assert(practiceAction(p,{...msg,type:'next'}));assert(!practiceAction(p,msg));assert.equal(p.answers.length,1);
});
test('all-correct and empty results lead to fresh review, even after all questions have been seen',()=>{
 const entire=pool('mixed',topics,'multi');for(const items of [[],entire.slice(0,5).map(q=>({...q,choice:q.correct})),entire.map(q=>({...q,choice:q.correct}))]){const p=makePractice(items,'multi',()=>.2);assert.equal(p.deck.length,3);assert(p.deck.every(x=>hasTranslation(x.id)));}
});
test('both duel players keep independent review progress without changing competition scores',()=>{
 const d=makeDuel({level:'mixed',topics,count:5,duration:0,language:'multi'});duelAction(d,{type:'ready',slot:0},1);duelAction(d,{type:'ready',slot:1},2);
 for(const slot of [0,1]){const q=duelQuestion(d,slot);duelAction(d,{type:'answer',slot,id:q.id,cursor:0,choice:slot?q.correct:(q.correct+1)%4},3);}
 duelAction(d,{type:'finish'},4);const before=d.players.map(x=>x.correct);const practice=d.players.map(x=>makePractice(duelReview(d,x.slot),d.language,()=>.2,x.deck.map(x=>x.id)));
 const q=practiceQuestion(practice[0]);assert(practiceAction(practice[0],{type:'answer',cursor:0,id:q.id,choice:q.correct}));assert.equal(practice[1].answers.length,0);assert.deepEqual(d.players.map(x=>x.correct),before);
});
test('multilingual room settings filter question bank on server and in tablet mode',()=>{
 const s={level:'mixed',topics,count:56,duration:0,language:'multi'};assert.equal(quizSettings(s).language,'multi');assert.throws(()=>quizSettings({...s,count:57}));assert.throws(()=>quizSettings({...s,language:'bad'}));assert(makeQuiz('12345678','h',s).deck.every(e=>hasTranslation(e.id)));assert(makeDuel(s).players.every(p=>p.deck.every(e=>hasTranslation(e.id))));
});
