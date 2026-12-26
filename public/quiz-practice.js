import {BANK,byId,shuffled,hasTranslation} from './quiz-bank.js?v=20261226learning';
// Personal practice: repeat each missed question, then a different question on its topic.
// Review never adds to competition points. No timer, no server writes.
export function makePractice(items,language='ja',random=Math.random,exclude=[]){
 const missed=items.filter(q=>q.choice!==q.correct),seen=new Set([...items.map(q=>q.id),...exclude]);
 const eligible=BANK.filter(q=>language==='ja'||hasTranslation(q.id));
 const deck=[],added=new Set();
 const append=q=>{if(q&&!added.has(q.id)){added.add(q.id);deck.push({id:q.id,order:shuffled([0,1,2,3],random)});return true}return false};
 const candidates=shuffled(eligible,random);
 for(const q of missed){
  append(byId[q.id]);
  const related=candidates.find(x=>x.topic===q.topic&&x.level===q.level&&!seen.has(x.id)&&!added.has(x.id))||candidates.find(x=>x.topic===q.topic&&!seen.has(x.id)&&!added.has(x.id));
  append(related||candidates.find(x=>x.topic===q.topic&&x.id!==q.id&&!added.has(x.id)));
 }
 if(!deck.length){const topics=new Set(items.map(q=>q.topic));const extra=candidates.filter(q=>topics.has(q.topic)&&!seen.has(q.id));for(const q of [...extra,...candidates]){if(!seen.has(q.id))append(q);if(deck.length>=3)break}if(deck.length<3){for(const q of candidates){append(q);if(deck.length>=3)break}}}
 return {deck,cursor:0,answers:[],pending:false,missed:missed.length,language};
}
export function practiceQuestion(p){const e=p.deck[p.cursor],q=e&&byId[e.id];return q?{...q,choices:e.order.map(i=>q.choices[i]),correct:e.order.indexOf(q.correct)}:null}
export function practiceAction(p,{type,cursor,id,choice}){
 const q=practiceQuestion(p);if(!q||cursor!==p.cursor||id!==q.id)return false;
 if(type==='answer'&&!p.pending&&Number.isInteger(choice)&&choice>=0&&choice<4){p.answers.push({id:q.id,choice,correct:choice===q.correct});p.pending=true;return true}
 if(type==='next'&&p.pending){p.cursor++;p.pending=false;return true}
 return false;
}
