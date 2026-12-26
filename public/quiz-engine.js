import {BANK,byId,TOPICS,deckFor,pool,LANGUAGES} from './quiz-bank.js?v=20261226learning';
export const LEVEL_IDS=['basic','advanced','mixed'];
export const MAX_PLAYERS=40;
export function quizSettings(input={}){
 const {level,topics,count,duration,language='ja'}=input;
 if(![...LANGUAGES.map(x=>x.id),'multi'].includes(language))throw Error('Invalid language');
 if(!LEVEL_IDS.includes(level)||!Array.isArray(topics)||!topics.length||topics.length>TOPICS.length||new Set(topics).size!==topics.length||topics.some(id=>!TOPICS.some(t=>t.id===id)))throw Error('出題範囲を確認してください');
 if(!Number.isInteger(count)||count<1||count>BANK.length||count>pool(level,topics,language).length)throw Error('問題数を確認してください');
 if(!Number.isInteger(duration)||duration<0||duration>1200||duration!==0&&duration<60)throw Error('制限時間を確認してください');
 return {level,topics:[...topics],count,duration,language};
}
export function makeQuiz(id,hostToken,input,now=Date.now(),random=Math.random){
 const settings=quizSettings(input);
 return {kind:'quiz',id,hostToken,settings,deck:deckFor(settings.level,settings.topics,settings.count,random,settings.language),players:[],phase:'lobby',deadline:0,pausedAt:null,revision:0,createdAt:now};
}
export function actor(room,token){if(token===room.hostToken)return {host:true};const p=room.players.find(p=>p.token===token);if(!p)throw Error('参加キーが無効です');return {host:false,slot:p.slot}}
export function joinQuiz(room,token,name){
 const existing=room.players.find(p=>p.token===token);if(existing)return;
 if(room.phase!=='lobby')throw Error('この大会はすでに開始しています');
 if(token===room.hostToken)throw Error('ホストキーでは参加できません');
 if(room.players.length>=MAX_PLAYERS)throw Error('参加上限に達しました');
 if(typeof name!=='string'||!name.trim()||name.trim().length>24||/[\u0000-\u001f\u007f]/.test(name))throw Error('ニックネームは1〜24文字で入力してください');
 if(room.players.some(p=>p.name===name.trim()))throw Error('この名前は使用されています。別の名前を入力してください');
 room.players.push({slot:Math.max(-1,...room.players.map(p=>p.slot))+1,token,name:name.trim(),cursor:0,correct:0,answers:[],pending:false});room.revision++;
}
export function refreshQuiz(room,now=Date.now()){
 if(room.phase==='playing'&&room.pausedAt===null&&((room.deadline>0&&now>=room.deadline)||room.players.every(p=>p.cursor>=room.deck.length&&!p.pending))){room.phase='finished';room.revision++;return true}return false;
}
function item(room,index){const entry=room.deck[index];const q=entry&&byId[entry.id];return q?{...q,choices:entry.order.map(i=>q.choices[i]),correct:entry.order.indexOf(q.correct)}:null}
function expose(q,answer=false){if(!q)return null;const {id,topic,level,prompt,choices,media}=q;return {id,topic,level,prompt,choices,...(media&&media.stage==='question'?{media}:{}),...(answer?{correct:q.correct,explanation:q.explanation,source:q.source,...(media?{media}:{})}:{})}}
export function quizView(room,who,now=Date.now()){
 const players=room.players.map(p=>({slot:p.slot,name:p.name,score:p.correct*100,correct:p.correct,attempts:p.answers.length,done:p.cursor>=room.deck.length&&!p.pending})).sort((a,b)=>b.score-a.score||a.slot-b.slot);
 const result={id:room.id,phase:room.phase,revision:room.revision,settings:room.settings,deadline:room.deadline,pausedAt:room.pausedAt,serverTime:now,players,host:who.host};
 if(who.host&&room.phase==='finished'){
 result.review=room.deck.map((e,i)=>{const q=item(room,i),answers=room.players.flatMap(p=>p.answers.filter(a=>a.index===i));return {...expose(q,true),attempted:answers.length,correctCount:answers.filter(a=>a.choice===q.correct).length}});
 }
 if(!who.host){const p=room.players.find(p=>p.slot===who.slot);result.own={slot:p.slot,name:p.name,cursor:p.cursor,score:p.correct*100,correct:p.correct,attempts:p.answers.length,pending:p.pending};if(room.phase==='playing'&&p.cursor<room.deck.length){const q=item(room,p.cursor);result.question=expose(q,p.pending);if(p.pending)result.own.choice=p.answers.at(-1)?.choice}
 if(room.phase==='finished')result.review=p.answers.map(a=>({...expose(item(room,a.index),true),choice:a.choice}));}
 return result;
}
export function quizAction(room,who,msg,now=Date.now()){
 if(msg.type==='sync'){refreshQuiz(room,now);return}
 refreshQuiz(room,now);
 const hostOnly=()=>{if(!who.host)throw Error('ホスト専用の操作です')};
 if(msg.type==='start'){hostOnly();if(room.phase!=='lobby'||!room.players.length)throw Error('参加者を待ってください');room.phase='playing';room.deadline=room.settings.duration?now+room.settings.duration*1000:0}
 else if(msg.type==='remove'){hostOnly();if(room.phase!=='lobby')throw Error('開始後は変更できません');if(!Number.isInteger(msg.slot)||!room.players.some(p=>p.slot===msg.slot))throw Error('参加者が見つかりません');room.players=room.players.filter(p=>p.slot!==msg.slot)}
 else if(msg.type==='finish'){hostOnly();if(room.phase!=='playing')throw Error('大会が始まっていません');room.phase='finished'}
 else if(msg.type==='pause'){hostOnly();if(room.phase!=='playing'||room.pausedAt!==null)throw Error('操作できません');room.pausedAt=now}
 else if(msg.type==='resume-time'){hostOnly();if(room.phase!=='playing'||room.pausedAt===null)throw Error('操作できません');if(room.deadline)room.deadline+=now-room.pausedAt;room.pausedAt=null}
 else if(msg.type==='extend'){hostOnly();if(room.phase!=='playing'||!room.deadline||![30,60].includes(msg.seconds))throw Error('延長できません');room.deadline+=msg.seconds*1000}
 else{
  if(who.host||room.phase!=='playing'||room.pausedAt!==null)throw Error('現在は回答できません');
  const p=room.players.find(p=>p.slot===who.slot),q=item(room,p.cursor);
  if(!q||msg.cursor!==p.cursor||msg.questionId!==q.id)throw Error('問題が更新されました');
  if(msg.type==='answer'){if(p.pending||!Number.isInteger(msg.choice)||msg.choice<0||msg.choice>3)throw Error('回答済み、または無効な回答です');p.answers.push({index:p.cursor,choice:msg.choice});if(msg.choice===q.correct)p.correct++;p.pending=true}
  else if(msg.type==='next'){if(!p.pending)throw Error('まず回答してください');p.pending=false;p.cursor++}
  else throw Error('無効な操作です');
 }
 room.revision++;refreshQuiz(room,now)
}
