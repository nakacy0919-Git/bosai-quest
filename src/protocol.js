import {makeRoom,addPlayer,actorFor,apply,view,token} from '../public/engine.js';
export async function handleMessage(io,session,raw){
 let msg;try{if(typeof raw!=='string'||raw.length>4096)throw Error('無効なメッセージ');msg=JSON.parse(raw);
 let room=await io.load();
 if(msg.type==='create'){
  if(room)throw Error('ルームは作成済みです');
  if(typeof msg.token!=='string'||msg.token.length<24)throw Error('ホストキーが不正');
  room=makeRoom({id:io.id,teams:msg.teams,size:msg.size,pack:msg.pack??0,waves:msg.waves??1,mode:msg.mode??'classic',scenarioMode:msg.scenarioMode??'standard',hostToken:msg.token,hybrid:msg.hybrid===true});
  session.token=msg.token;await io.save(room);await io.attach(session);await io.broadcast(room);return;
 }
 if(!room)throw Error('ルームがありません');
 if(msg.type==='team-join'){
  const actor=actorFor(room,msg.token);
  if(!actor.shared||actor.team!==msg.team)throw Error('チーム参加キーを確認してください');
  if(room.status==='lobby')for(let i=0;i<room.size;i++){const seat=actor.team*room.size+i;if(!room.players[seat])addPlayer(room,{seat,name:'席 '+(i+1),playerToken:token()})}
  if(!room.players[actor.seat])throw Error('チームが未登録です');
  room.revision++;session.token=msg.token;await io.save(room);await io.attach(session);await io.broadcast(room);return;
 }
 if(msg.type==='join'){
  if(room.hybrid)throw Error('紙カード版はチーム端末で参加してください');
  if(typeof msg.token!=='string'||msg.token.length<24)throw Error('参加キーが不正');if(msg.size!==room.size||msg.team!==Math.floor(msg.seat/room.size))throw Error('ホストのチーム人数・席番号を確認してください');
  if(Object.values(room.players).some(p=>p.token===msg.token&&p.seat!==msg.seat))throw Error('別の席に登録済みです');
  addPlayer(room,{seat:msg.seat,name:msg.name,playerToken:msg.token});room.revision++;
  session.token=msg.token;await io.save(room);await io.attach(session);await io.broadcast(room);return;
 }
 if(msg.type==='resume'){actorFor(room,msg.token);session.token=msg.token;await io.attach(session);io.send({type:'state',state:view(room,actorFor(room,session.token))});return}
 if(!session.token)throw Error('参加してください');
 const actor=actorFor(room,session.token);apply(room,actor,msg);await io.save(room);await io.broadcast(room);
 }catch(e){io.send({type:'error',message:String(e.message||e)})}
}
