import {DurableObject} from 'cloudflare:workers';
import {handleMessage,allowMessage,MAX_ROOM_SOCKETS,MAX_FRAME_BYTES} from './protocol.js';
import {handleQuiz,quizActor,quizState} from './quiz-protocol.js';
import {actorFor,view} from '../public/engine.js';
export class QuestRoom extends DurableObject {
 constructor(ctx,env){super(ctx,env);this.queue=Promise.resolve();this.budgets=new WeakMap()}
 async fetch(request){if(request.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response('WebSocket required',{status:426});
 if(this.ctx.getWebSockets().length>=MAX_ROOM_SOCKETS)return new Response('Room capacity reached',{status:429});
 // A room that is never created must not keep idle unauthenticated sockets indefinitely.
 if(!await this.ctx.storage.getAlarm())await this.ctx.storage.setAlarm(Date.now()+2*60*1000);
 if(this.ctx.getWebSockets().length>=MAX_ROOM_SOCKETS)return new Response('Room capacity reached',{status:429});
 const id=new URL(request.url).pathname.split('/').pop();const pair=new WebSocketPair();const [client,server]=Object.values(pair);this.ctx.acceptWebSocket(server);server.serializeAttachment({id,kind:new URL(request.url).pathname.startsWith('/api/quiz/')?'quiz':'quest',token:null});return new Response(null,{status:101,webSocket:client})}
 async webSocketMessage(ws,message){
  let budget=this.budgets.get(ws);if(!budget){budget={};this.budgets.set(ws,budget)}
  if(typeof message!=='string'||message.length>MAX_FRAME_BYTES||!allowMessage(budget)){try{ws.close(1008,'Message limit')}catch{};return}

  // Serialize state mutations and persist before broadcasting; idle sockets can hibernate.
  this.queue=this.queue.catch(()=>{}).then(async()=>{
   const session=ws.deserializeAttachment();const ctx=this.ctx;
   const io={id:session.id,load:()=>ctx.storage.get('room'),save:async r=>{const existed=!!await ctx.storage.get('room');await ctx.storage.put('room',r);if(!existed||!await ctx.storage.getAlarm())await ctx.storage.setAlarm(Date.now()+4*60*60*1000)},attach:s=>ws.serializeAttachment(s),send:p=>{try{ws.send(JSON.stringify(p))}catch{}},broadcast:r=>{for(const peer of ctx.getWebSockets()){try{const a=peer.deserializeAttachment();if(a?.token)peer.send(JSON.stringify({type:'state',state:session.kind==='quiz'?quizState(r,quizActor(r,a.token)):view(r,actorFor(r,a.token))}))}catch{try{peer.close(1008,'Session revoked')}catch{}}}}};
   await (session.kind==='quiz'?handleQuiz:handleMessage)(io,session,message);
  });await this.queue;
 }
 async alarm(){for(const ws of this.ctx.getWebSockets())try{ws.close(1000,'Room expired')}catch{};await this.ctx.storage.deleteAll()}
}
export default {async fetch(request,env){const url=new URL(request.url);const quiz=url.pathname.match(/^\/api\/quiz\/([0-9]{8})$/);if(quiz){if(request.headers.get('Origin')&&![url.origin,'https://nakacy0919-git.github.io'].includes(request.headers.get('Origin')))return new Response('Forbidden',{status:403});return env.ROOMS.get(env.ROOMS.idFromName('quiz:'+quiz[1])).fetch(request)}const match=url.pathname.match(/^\/api\/room\/((?:[0-9]{8}|[A-Z2-9]{6,12}))$/);if(match){if(request.headers.get('Origin')&&![url.origin,'https://nakacy0919-git.github.io'].includes(request.headers.get('Origin')))return new Response('Forbidden',{status:403});return env.ROOMS.get(env.ROOMS.idFromName(match[1])).fetch(request)}if(url.pathname.startsWith('/api/'))return new Response('Not found',{status:404});return env.ASSETS.fetch(request)}};

