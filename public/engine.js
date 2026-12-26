import {makeShelter,shelterApply,shelterView,releaseRole} from './shelter.js?v=20261227community';
import {STAGES,scenario} from './data.js?v=20261222d';
export const teamName=n=>String.fromCharCode(65+n);
export const token=()=>crypto.randomUUID().replaceAll('-','');
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function shortCode(n=6){const b=crypto.getRandomValues(new Uint8Array(n));return Array.from(b,x=>alphabet[x%alphabet.length]).join('')}
// Eight decimal digits for classroom invitations; private tokens remain high entropy.
export const ROOM_CODE_PATTERN=/^(?:[0-9]{8}|[A-Z2-9]{6,12})$/;
export function roomCode(){let n;do{n=crypto.getRandomValues(new Uint32Array(1))[0]}while(n>=4200000000);return String(n%100000000).padStart(8,'0')}
export function cleanName(name){const n=String(name??'').trim();if(!n||n.length>24||/[\u0000-\u001f\u007f]/.test(n))throw Error('ニックネームを1〜24文字で入力してください');return n}
export function joinAvailable(room,{team,name,playerToken}){
 if(!Number.isInteger(team)||team<0||team>=room.teams||room.hybrid)throw Error('チームを確認してください');
 if(room.status!=='lobby')throw Error('ゲーム開始後は新規参加できません');
 const old=Object.values(room.players).find(p=>p.token===playerToken);
 if(old){if(old.team!==team)throw Error('別のチームに登録済みです');return old}
 const available=Array.from({length:room.size},(_,i)=>team*room.size+i).filter(s=>!Object.hasOwn(room.players,s));
 if(!available.length)throw Error('このチームは満員です。別のチームを選んでください');
 const index=crypto.getRandomValues(new Uint32Array(1))[0]%available.length;
 return addPlayer(room,{seat:available[index],name:cleanName(name),playerToken});
}
export function publicRoomInfo(room){return {id:room.id,teams:room.teams,size:room.size,hybrid:!!room.hybrid,mode:room.mode==='shelter'?'shelter':'classic',status:room.status,available:Array.from({length:room.teams},(_,t)=>room.size-Object.values(room.players).filter(p=>p.team===t).length)}}
export function makeRoom({id='REHEARSE',teams=5,size=5,hostToken=token(),rehearsal=false,pack=0,waves=1,mode='classic',scenarioMode='standard',hybrid=false,pace='host',roleMode='auto',tutorial=false,rolePlay=false}={}){
 if(!Number.isInteger(teams)||teams<2||teams>5||!Number.isInteger(size)||size<2||size>6)throw Error('人数設定が不正です');
 if(![0,1].includes(pack)||![1,2].includes(waves))throw Error('デッキ設定が不正です');if(waves===2)pack=0;
 const room={version:2,id,teams,size,pack,waves,plans:[],resolved:[],hostToken,stage:0,status:'lobby',players:{},cards:[],connections:[],log:[],revision:0,startedAt:null,stageAt:null,events:[],rehearsal};
 if(mode==='shelter'){if(!['host','team'].includes(pace)||!['auto','choice'].includes(roleMode))throw Error('進行・役割設定が不正です');room.hybrid=hybrid===true;room.tutorial=tutorial===true;room.rolePlay=rolePlay===true;room.tutorialReady=[];room.pace=pace;room.roleMode=room.hybrid?'auto':roleMode;if(room.hybrid)room.teamKeys=Array.from({length:teams},()=>shortCode(12));makeShelter(room,scenarioMode);if(rehearsal)for(let i=0;i<teams*size;i++)addPlayer(room,{seat:i,name:'Player '+(i+1),playerToken:'demo-seat-'+i});return room}
 if(mode!=='classic')throw Error('ゲーム形式が不正です');
 for(let stage=0;stage<STAGES.length;stage++){
  const used=new Set();
  for(let t=0;t<teams*waves;t++){
   const profile=scenario(stage,teams,t,pack).profile;
   const options=profile.plans.map((text,i)=>({key:token(),text,correct:i===0}));
   for(let i=options.length-1;i>0;i--){const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);[options[i],options[j]]=[options[j],options[i]]}
   room.plans.push({stage,mission:t,options});
   
   for(let role=0;role<size;role++){
    const ownerTeam=t%teams;const owner=ownerTeam*size+(role+stage+Math.floor(t/teams)*2)%size;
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
 if(playerToken===room.hostToken||room.teamKeys?.includes(playerToken)||Object.values(room.players).some(p=>p.token===playerToken&&p.seat!==seat))throw Error('参加キーはすでに使用されています');
 const old=room.players[seat];
 if(old&&old.token!==playerToken)throw Error('この席は使用中です');
 if(room.status!=='lobby'&&!old)throw Error('ゲーム開始後は新規参加できません');
 if(!old)room.players[seat]={seat,name:String(name||'Player '+(seat+1)).slice(0,24),token:playerToken,team:Math.floor(seat/room.size)};
 return room.players[seat];
}
export function actorFor(room,t){if(t===room.hostToken)return {host:true};if(room.hybrid&&typeof t==='string'&&room.teamKeys.includes(t))return {shared:true,team:room.teamKeys.indexOf(t),seat:room.teamKeys.indexOf(t)*room.size};const p=Object.values(room.players).find(p=>p.token===t);if(!p)throw Error('認証できません');return p}
export function missionState(room,stage,mission){
 const cards=room.cards.filter(c=>c.stage===stage&&c.mission===mission);
 return {stage,mission,team:mission%room.teams,title:scenario(stage,room.teams,mission,room.pack||0).title,ready:cards.filter(c=>c.role>0&&c.used).length===cards.length-1,done:room.resolved.includes(stage+':'+mission),connected:cards.filter(c=>c.role>0&&c.used).length,required:cards.length-1};
}
function log(room,text,kind='info'){room.log.unshift({text,kind,at:Date.now()});room.log=room.log.slice(0,80)}
export function apply(room,actor,action){
 if(!action||typeof action.type!=='string')throw Error('操作が不正です');
 if(action.type==='rename-seat'){
  if(!actor.host||room.status!=='lobby'||room.hybrid||!Number.isInteger(action.seat)||!Object.hasOwn(room.players,action.seat))throw Error('待機中の個人端末のみ、ホストが名前を修正できます');
  room.players[action.seat].name=cleanName(action.name);room.revision++;return room;
 }
 if(action.type==='reset-team'){
  if(!actor.host||room.status!=='lobby'||!room.hybrid||!Number.isInteger(action.team)||action.team<0||action.team>=room.teams)throw Error('待機中のみ、ホストがチーム登録を解除できます');
  for(let i=0;i<room.size;i++)delete room.players[action.team*room.size+i];
  room.teamKeys[action.team]=shortCode(12);room.revision++;return room;
 }
 if(action.type==='remove-seat'){
  if(!actor.host||room.status!=='lobby'||room.hybrid||!Number.isInteger(action.seat)||!Object.hasOwn(room.players,action.seat))throw Error('待機中の個人端末のみ、ホストが登録解除できます');
  releaseRole(room,action.seat);delete room.players[action.seat];room.revision++;return room;
 }
 if(room.mode==='shelter'){if(actor.shared){if(!action.type.startsWith('s-')||!Number.isInteger(action.asSeat)||Math.floor(action.asSeat/room.size)!==actor.team||!room.players[action.asSeat])throw Error('自分のチームの住民を選択してください');actor=room.players[action.asSeat]}return shelterApply(room,actor,action);}
 const active=()=>{if(room.status!=='running')throw Error('ゲームが進行中ではありません')};
 const host=()=>{if(!actor.host)throw Error('ホストのみ操作できます')};
 if(action.type==='start'){host();if(room.status!=='lobby')throw Error('開始済みです');if(Object.keys(room.players).length!==room.teams*room.size)throw Error('全席の参加を確認してください');room.status='running';room.startedAt=room.stageAt=Date.now();log(room,'訓練開始','event')}
 else if(action.type==='offer'){active();const c=room.cards.find(c=>c.id===action.card);if(!c||c.stage!==room.stage||c.owner!==actor.seat||c.role===0||c.used)throw Error('提供できないカードです');if(action.confirmed!==true||!['speech','gesture','drawing'].includes(action.method))throw Error('対話と伝え方の確認が必要です');c.offered=true;c.method=action.method;log(room,'TEAM '+teamName(c.team)+' が情報を提供','offer')}
 else if(action.type==='connect'){active();const problem=room.cards.find(c=>c.id===action.problem);if(!problem||problem.role!==0||problem.owner!==actor.seat||problem.stage!==room.stage)throw Error('自分の問題カードを選択してください');const c=room.cards.find(c=>c.stage===room.stage&&c.code===String(action.code||'').trim().toUpperCase());if(!c||!c.offered||c.used||c.role===0||c.mission!==problem.mission)throw Error('この情報はまだ接続できません。相手と内容を確認してください。');if(c.owner===actor.seat||c.team!==problem.team)throw Error('同じチームの別の参加者と連携してください');if(action.confirmed!==true)throw Error('本人が内容を理解できたことを確認してください');const p=scenario(room.stage,room.teams,problem.mission,room.pack||0).profile;if(!p.methods.includes(c.method))throw Error('本人が使える伝達方法を選び、もう一度対話してください');c.used=true;room.connections.push({stage:room.stage,from:c.team,to:problem.team,fromSeat:c.owner,toSeat:problem.owner,card:c.id,mission:c.mission,method:c.method});log(room,'TEAM '+teamName(c.team)+'｜席 '+(c.owner%room.size+1)+' → '+(problem.owner%room.size+1)+'：情報連結','connect');if(missionState(room,room.stage,problem.mission).ready)log(room,'TEAM '+teamName(c.team)+'｜情報が揃いました。チームで解決案を決めよう','event')}
 else if(action.type==='resolve'){active();const c=room.cards.find(c=>c.id===action.problem);if(!c||c.role!==0||c.owner!==actor.seat||c.stage!==room.stage)throw Error('自分の住民カードを選択してください');const m=missionState(room,c.stage,c.mission);if(m.done||!m.ready||action.confirmed!==true)throw Error('全員の情報と合意を確認してください');const p=room.plans.find(p=>p.stage===c.stage&&p.mission===c.mission);if(!p.options.some(o=>o.key===action.choice&&o.correct))throw Error('解決案をもう一度チームで検討してください');room.resolved.push(c.stage+':'+c.mission);log(room,'解決！ TEAM '+teamName(c.team)+'｜'+m.title,'solved')}
 else if(action.type==='next'){host();active();const done=Array.from({length:room.teams*(room.waves||1)},(_,i)=>missionState(room,room.stage,i).done).every(Boolean);if(!done&&!action.confirm)throw Error('未解決の課題があります。引き継ぎを確認してください。');if(!done)log(room,'未解決課題は振り返りへ引き継ぎ','event');if(room.stage===STAGES.length-1){room.status='reflection';log(room,'72時間の訓練終了。振り返りへ','solved')}else{room.stage++;room.stageAt=Date.now();log(room,STAGES[room.stage].name+' 開始','event')}}
 else if(action.type==='event'){host();active();const text=['情報源を確認し、未確認情報をそのまま広げないように話し合おう。','支援を必要とする人が自分から申し出られる仕組みを考えよう。','避難所外の住民にも情報が届く方法を考えよう。'][room.events.length%3];room.events.push({text,stage:room.stage,at:Date.now()});log(room,text,'event')}
 else if(action.type==='finish'){host();if(room.status!=='reflection')throw Error('振り返りを開始してください');room.status='finished';log(room,'訓練終了','event')}
 else throw Error('未対応の操作');
 room.revision++;return room;
}
export function cardDetail(room,c){
 const m=scenario(c.stage,room.teams,c.mission,room.pack||0);let clues=m.clues;
 // 2〜5人でも残りの情報が欠落しないよう、最終役にまとめる
 const content=c.role===0?m.problem:c.role===room.size-1?clues.slice(c.role-1).join('\n'):clues[c.role-1];
 const plan=room.plans.find(p=>p.stage===c.stage&&p.mission===c.mission);
 return {...c,profile:c.role===0?{secret:m.profile.secret,words:m.profile.words,rule:m.profile.rule,mode:m.profile.mode,methods:m.profile.methods}:undefined,choices:c.role===0&&missionState(room,c.stage,c.mission).ready?plan.options.map(({key,text})=>({key,text})):undefined,prompt:c.role>0?'カードの情報を自分の言葉や絵で説明し、本人に必要か質問する。コードは理解を確認してから公開。':undefined,title:c.role===0?m.title:(content.split('｜')[0]||'情報').slice(0,22),content,scene:m.scene,language:c.role===0?m.language:undefined,method:c.role===0?m.method:undefined,interpretation:c.role===0?m.interpretation:undefined,need:c.role===0?m.need:undefined,code:c.role!==0&&c.offered?c.code:undefined};
}
export function view(room,actor){
 if(room.mode==='shelter')return shelterView(room,actor);
 const all=!!actor.host;
 return {version:2,id:room.id,teams:room.teams,size:room.size,pack:room.pack||0,waves:room.waves||1,stage:room.stage,status:room.status,revision:room.revision,startedAt:room.startedAt,stageAt:room.stageAt,players:Object.values(room.players).map(({token,...p})=>p),cards:room.cards.filter(c=>all||c.owner===actor.seat&&c.stage===room.stage).map(c=>{const d=cardDetail(room,c);if(!all&&d.role===0&&d.language!=='日本語'){d.title='Resident message';delete d.interpretation;delete d.need;delete d.method}if(!all&&d.role>0)delete d.mission;return d}),missions:Array.from({length:STAGES.length},(_,s)=>Array.from({length:room.teams*(room.waves||1)},(_,t)=>missionState(room,s,t))),connections:room.connections,events:room.events,log:room.log,actor:all?{host:true}:{seat:actor.seat,team:actor.team,name:actor.name}};
}
