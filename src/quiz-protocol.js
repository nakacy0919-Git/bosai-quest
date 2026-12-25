import {makeQuiz,actor,joinQuiz,quizAction,quizView,refreshQuiz} from '../public/quiz-engine.js';
import {MAX_MESSAGE_BYTES} from './protocol.js';
const validToken=t=>typeof t==='string'&&/^[A-Za-z0-9_-]{24,100}$/.test(t);
export const quizActor=actor,quizState=quizView;
export async function handleQuiz(io,session,raw){
 try{
 if(typeof raw!=='string'||new TextEncoder().encode(raw).length>MAX_MESSAGE_BYTES)throw Error('無効なメッセージ');
 const msg=JSON.parse(raw);if(!msg||Array.isArray(msg)||typeof msg.type!=='string')throw Error('無効なメッセージ');
 let room=await io.load();const now=Date.now();
 if(['create','join','resume'].includes(msg.type)){
  if(!validToken(msg.token)||session.token&&session.token!==msg.token)throw Error('参加キーが不正です');
  if(msg.type==='create'){if(room)throw Error('ルームは作成済みです');room=makeQuiz(io.id,msg.token,msg.settings,now)}
  else if(!room||room.kind!=='quiz')throw Error('クイズルームが見つかりません');
  else if(msg.type==='join')joinQuiz(room,msg.token,msg.name);
  else actor(room,msg.token);
  session.token=msg.token;await io.save(room);await io.attach(session);await io.broadcast(room);return;
 }
 if(!room||room.kind!=='quiz'||!session.token)throw Error('ルームに参加してください');
 const who=actor(room,session.token),before=room.revision;
 try{quizAction(room,who,msg,now)}finally{
  if(room.revision!==before){await io.save(room);await io.broadcast(room)}
 }
 if(room.revision===before)io.send({type:'state',state:quizView(room,who,now)});
 }catch(e){io.send({type:'error',message:String(e.message||e)})}
}
