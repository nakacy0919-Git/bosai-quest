import {byId,deckFor,pool} from './quiz-bank.js?v=20261226learning';
/** Two independent seats, same question set with different starting positions.
 * No server, shared clock, no speed bonus; duplicate and stale taps are ignored.
 */
export function makeDuel({level,topics,count,duration,language='ja'},names=['PLAYER 1','PLAYER 2'],random=Math.random){
 if(!Number.isInteger(count)||count<2||count>pool(level,topics,language).length||![0,180,300,600].includes(duration))throw Error('対面対戦の設定を確認してください');
 const deck=deckFor(level,topics,count,random,language);
 const cut=Math.ceil(deck.length/2);
 return {phase:'ready',language,duration,deadline:0,pausedAt:null,players:[0,1].map(slot=>({slot,name:String(names[slot]||'PLAYER '+(slot+1)).trim().slice(0,24)||'PLAYER '+(slot+1),ready:false,deck:slot?[...deck.slice(cut),...deck.slice(0,cut)]:deck,cursor:0,answers:[],correct:0,pending:false}))};
}
export function duelRemaining(s,now=Date.now()){return s.deadline?Math.max(0,s.deadline-(s.pausedAt??now)):0;}
export function duelQuestion(s,slot){
 const p=s.players[slot],entry=p?.deck[p.cursor],q=entry&&byId[entry.id];
 return q?{...q,choices:entry.order.map(i=>q.choices[i]),correct:entry.order.indexOf(q.correct)}:null;
}
export function tickDuel(s,now=Date.now()){
 if(s.phase==='playing'&&s.pausedAt===null&&((s.deadline&&duelRemaining(s,now)===0)||s.players.every(p=>p.cursor>=p.deck.length))){s.phase='finished';return true;}return false;
}
export function duelAction(s,a,now=Date.now()){
 tickDuel(s,now);
 const p=s.players[a.slot];
 if(a.type==='ready'&&s.phase==='ready'&&p&&!p.ready){p.ready=true;if(s.players.every(x=>x.ready)){s.phase='playing';s.deadline=s.duration?now+s.duration*1000:0;}return true;}
 if(a.type==='finish'&&s.phase==='playing'){s.phase='finished';return true;}
 if(a.type==='pause'&&s.phase==='playing'&&s.pausedAt===null){s.pausedAt=now;return true;}
 if(a.type==='resume'&&s.phase==='playing'&&s.pausedAt!==null){if(s.deadline)s.deadline+=now-s.pausedAt;s.pausedAt=null;return true;}
 if(s.phase!=='playing'||s.pausedAt!==null||!p)return false;
 const q=duelQuestion(s,a.slot);if(!q||a.cursor!==p.cursor||a.id!==q.id)return false;
 if(a.type==='answer'&&!p.pending&&Number.isInteger(a.choice)&&a.choice>=0&&a.choice<=3){p.answers.push({cursor:p.cursor,choice:a.choice,correct:a.choice===q.correct});p.correct+=Number(a.choice===q.correct);p.pending=true;return true;}
 if(a.type==='next'&&p.pending){p.pending=false;p.cursor++;tickDuel(s,now);return true;}
 return false;
}
export function duelWinner(s){const [a,b]=s.players;return a.correct===b.correct?null:a.correct>b.correct?0:1;}
export function duelReview(s,slot){const p=s.players[slot];return p.answers.map(a=>{const entry=p.deck[a.cursor],q=byId[entry.id];return {...q,choices:entry.order.map(i=>q.choices[i]),correct:entry.order.indexOf(q.correct),choice:a.choice};})}
