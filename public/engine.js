import {STAGES,scenario} from './data.js?v=20261222c';
export const teamName=n=>String.fromCharCode(65+n);
export const token=()=>crypto.randomUUID().replaceAll('-','');
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function shortCode(n=6){const b=crypto.getRandomValues(new Uint8Array(n));return Array.from(b,x=>alphabet[x%alphabet.length]).join('')}
export function makeRoom({id='REHEARSE',teams=5,size=5,hostToken=token(),rehearsal=false,pack=0,waves=1}={}){
 if(!Number.isInteger(teams)||teams<2||teams>5||!Number.isInteger(size)||size<3||size>6)throw Error('人数設定が不正です');
 if(![0,1].includes(pack)||![1,2].includes(waves))throw Error('デッキ設定が不正です');if(waves===2)pack=0;
 const room={id,teams,size,pack,waves,hostToken,stage:0,status:'lobby',players:{},cards:[],connections:[],log:[],revision:0,startedAt:null,stageAt:null,events:[],rehearsal};
 for(let stage=0;stage<STAGES.length;stage++){
  const used=new Set();
  for(let t=0;t<teams*waves;t++){
   
   for(let role=0;role<size;role++){
    const ownerTeam=(t%teams+role+(role?Math.floor(t/teams):0))%teams;const owner=ownerTeam*size+role;
    let code;do{code=shortCode()}while(used.has(code));used.add(code);
    room.cards.push({id:token(),stage,mission:t,role,owner,team:ownerTeam,code,offered:false,used:false});
   }
  }
 }
 if(rehearsal)for(let i=0;i<teams*size;i++)addPlayer(room,{seat:i,name:'Player '+(i+1),playerToken:'demo-seat-'+i});
 return room;
}
export function addPlayer(room,{seat,name,playerToken=token()}){
 if(!Number.isInteger(seat)||seat<0||seat>=room.teams*room.size)throw Error('席番号が不正です');
 if(typeof playerToken!=='string'||playerToken.length<8||playerToken.length>100)throw Error('参加キーが不正です');
 const old=room.players[seat];
 if(old&&old.token!==playerToken)throw Error('この席は使用中です');
 if(room.status!=='lobby'&&!old)throw Error('ゲーム開始後は新規参加できません');
 if(!old)room.players[seat]={seat,name:String(name||'Player '+(seat+1)).slice(0,24),token:playerToken,team:Math.floor(seat/room.size)};
 return room.players[seat];
}
export function actorFor(room,t){if(t===room.hostToken)return {host:true};const p=Object.values(room.players).find(p=>p.token===t);if(!p)throw Error('認証できません');return p}
export function missionState(room,stage,mission){
 const cards=room.cards.filter(c=>c.stage===stage&&c.mission===mission);
 return {stage,mission,team:mission%room.teams,title:scenario(stage,room.teams,mission,room.pack||0).title,done:cards.filter(c=>c.role>0&&c.used).length===cards.length-1,connected:cards.filter(c=>c.role>0&&c.used).length,required:cards.length-1};
}
function log(room,text,kind='info'){room.log.unshift({text,kind,at:Date.now()});room.log=room.log.slice(0,80)}
export function apply(room,actor,action){
 if(!action||typeof action.type!=='string')throw Error('操作が不正です');
 const active=()=>{if(room.status!=='running')throw Error('ゲームが進行中ではありません')};
 const host=()=>{if(!actor.host)throw Error('ホストのみ操作できます')};
 if(action.type==='start'){host();if(room.status!=='lobby')throw Error('開始済みです');if(Object.keys(room.players).length!==room.teams*room.size)throw Error('全席の参加を確認してください');room.status='running';room.startedAt=room.stageAt=Date.now();log(room,'訓練開始','event')}
 else if(action.type==='offer'){active();const c=room.cards.find(c=>c.id===action.card);if(!c||c.stage!==room.stage||c.owner!==actor.seat||c.role===0||c.used)throw Error('提供できないカードです');c.offered=true;c.method=['speech','gesture','drawing','translation'].includes(action.method)?action.method:'unspecified';log(room,'TEAM '+teamName(c.team)+' が情報を提供','offer')}
 else if(action.type==='connect'){active();const problem=room.cards.find(c=>c.id===action.problem);if(!problem||problem.role!==0||problem.owner!==actor.seat||problem.stage!==room.stage)throw Error('自分の問題カードを選択してください');const c=room.cards.find(c=>c.stage===room.stage&&c.code===String(action.code||'').trim().toUpperCase());if(!c||!c.offered||c.used||c.role===0||c.mission!==problem.mission)throw Error('この情報はまだ接続できません。相手と内容を確認してください。');if(c.owner===actor.seat)throw Error('他の参加者と連携してください');c.used=true;room.connections.push({stage:room.stage,from:c.team,to:problem.team,card:c.id,mission:c.mission,method:c.method||'unspecified'});log(room,'TEAM '+teamName(c.team)+' → TEAM '+teamName(problem.team)+'：情報連結','connect');if(missionState(room,room.stage,problem.mission).done)log(room,'解決！ '+scenario(room.stage,room.teams,problem.mission,room.pack||0).title,'solved')}
 else if(action.type==='next'){host();active();const done=Array.from({length:room.teams*(room.waves||1)},(_,i)=>missionState(room,room.stage,i).done).every(Boolean);if(!done&&!action.confirm)throw Error('未解決の課題があります。引き継ぎを確認してください。');if(!done)log(room,'未解決課題は振り返りへ引き継ぎ','event');if(room.stage===STAGES.length-1){room.status='reflection';log(room,'72時間の訓練終了。振り返りへ','solved')}else{room.stage++;room.stageAt=Date.now();log(room,STAGES[room.stage].name+' 開始','event')}}
 else if(action.type==='event'){host();active();const text=['情報源を確認し、未確認情報をそのまま広げないように話し合おう。','支援を必要とする人が自分から申し出られる仕組みを考えよう。','避難所外の住民にも情報が届く方法を考えよう。'][room.events.length%3];room.events.push({text,stage:room.stage,at:Date.now()});log(room,text,'event')}
 else if(action.type==='finish'){host();if(room.status!=='reflection')throw Error('振り返りを開始してください');room.status='finished';log(room,'訓練終了','event')}
 else throw Error('未対応の操作');
 room.revision++;return room;
}
export function cardDetail(room,c){
 const m=scenario(c.stage,room.teams,c.mission,room.pack||0);let clues=m.clues;
 // 3〜5人でも残りの情報が欠落しないよう、最終役にまとめる
 const content=c.role===0?m.problem:c.role===room.size-1?clues.slice(c.role-1).join('\n'):clues[c.role-1];
 return {...c,title:c.role===0?m.title:(content.split('｜')[0]||'情報').slice(0,22),content,scene:m.scene,language:c.role===0?m.language:undefined,method:c.role===0?m.method:undefined,interpretation:c.role===0?m.interpretation:undefined,need:c.role===0?m.need:undefined,code:c.role!==0&&c.offered?c.code:undefined};
}
export function view(room,actor){
 const all=!!actor.host;
 return {id:room.id,teams:room.teams,size:room.size,pack:room.pack||0,waves:room.waves||1,stage:room.stage,status:room.status,revision:room.revision,startedAt:room.startedAt,stageAt:room.stageAt,players:Object.values(room.players).map(({token,...p})=>p),cards:room.cards.filter(c=>all||c.owner===actor.seat&&c.stage===room.stage).map(c=>{const d=cardDetail(room,c);if(!all&&d.role===0&&d.language!=='日本語'){d.title='Resident message';delete d.interpretation;delete d.need;delete d.method}if(!all&&d.role>0)delete d.mission;return d}),missions:Array.from({length:STAGES.length},(_,s)=>Array.from({length:room.teams*(room.waves||1)},(_,t)=>missionState(room,s,t))),connections:room.connections,events:room.events,log:room.log,actor:all?{host:true}:{seat:actor.seat,team:actor.team,name:actor.name}};
}
