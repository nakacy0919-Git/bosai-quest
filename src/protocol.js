import {makeRoom,addPlayer,actorFor,apply,view,token,joinAvailable,publicRoomInfo} from '../public/engine.js';
export const MAX_MESSAGE_BYTES=4096;
export const MAX_ROOM_SOCKETS=80;
export const MAX_FRAME_BYTES=8192;
const bytes=new TextEncoder();
export function allowMessage(budget,now=Date.now()){
 // A generous burst permits the class test while limiting a single connection.
 const elapsed=Math.max(0,now-(budget.at??now));budget.at=now;
 budget.tokens=Math.min(80,(budget.tokens??80)+elapsed*20/1000);
 if(budget.tokens<1)return false;budget.tokens--;return true;
}
const validToken=t=>typeof t==='string'&&/^[A-Za-z0-9_-]{24,100}$/.test(t);
export async function handleMessage(io,session,raw){
 let msg;try{if(typeof raw!=='string'||raw.length>MAX_MESSAGE_BYTES||bytes.encode(raw).length>MAX_MESSAGE_BYTES)throw Error('無効なメッセージ');msg=JSON.parse(raw);if(!msg||Array.isArray(msg)||typeof msg!=='object'||typeof msg.type!=='string')throw Error('無効なメッセージ');
 if(['create','join','team-join','resume'].includes(msg.type)&&session.token&&session.token!==msg.token)throw Error('別の参加キーで接続するには接続をやり直してください');
 let room=await io.load();
 if(msg.type==='create'){
  if(room)throw Error('ルームは作成済みです');
  if(!validToken(msg.token))throw Error('ホストキーが不正');
  room=makeRoom({id:io.id,teams:msg.teams,size:msg.size,pack:msg.pack??0,waves:msg.waves??1,mode:msg.mode??'classic',scenarioMode:msg.scenarioMode??'standard',hostToken:msg.token,hybrid:msg.hybrid===true,pace:msg.pace??'host',roleMode:msg.roleMode??'auto',tutorial:msg.tutorial===true,rolePlay:msg.rolePlay===true});
  session.token=msg.token;await io.save(room);await io.attach(session);await io.broadcast(room);return;
 }
 if(!room)throw Error('ルームがありません');
 if(msg.type==='room-info'){
  if(session.token)throw Error('参加後の情報照会はできません');
  io.send({type:'room-info',room:publicRoomInfo(room)});return;
 }
 if(msg.type==='team-join'){
  const actor=actorFor(room,msg.token);
  if(!actor.shared||actor.team!==msg.team)throw Error('チーム参加キーを確認してください');
  if(room.status==='lobby')for(let i=0;i<room.size;i++){const seat=actor.team*room.size+i;if(!room.players[seat])addPlayer(room,{seat,name:'席 '+(i+1),playerToken:token()})}
  if(!room.players[actor.seat])throw Error('チームが未登録です');
  room.revision++;session.token=msg.token;await io.save(room);await io.attach(session);await io.broadcast(room);return;
 }
 if(msg.type==='join'){
  if(room.hybrid)throw Error('紙カード版はチーム端末で参加してください');
  if(!validToken(msg.token))throw Error('参加キーが不正');
  // Current clients send only the selected team and name. Retain old-client compatibility
  // with explicit seats but validate them against the authoritative room.
  if(msg.seat===undefined){joinAvailable(room,{team:msg.team,name:msg.name,playerToken:msg.token})}
  else {if(!Number.isInteger(msg.seat)||msg.size!==room.size||msg.team!==Math.floor(msg.seat/room.size))throw Error('ホストのチーム人数・席番号を確認してください');
   if(Object.values(room.players).some(p=>p.token===msg.token&&p.seat!==msg.seat))throw Error('別の席に登録済みです');
   addPlayer(room,{seat:msg.seat,name:msg.name,playerToken:msg.token});}
  room.revision++;
  session.token=msg.token;await io.save(room);await io.attach(session);await io.broadcast(room);return;
 }
 if(msg.type==='resume'){actorFor(room,msg.token);session.token=msg.token;await io.attach(session);io.send({type:'state',state:view(room,actorFor(room,session.token))});return}
 if(!session.token)throw Error('参加してください');
 const actor=actorFor(room,session.token);apply(room,actor,msg);await io.save(room);await io.broadcast(room);
 }catch(e){io.send({type:'error',message:String(e.message||e)})}
}
