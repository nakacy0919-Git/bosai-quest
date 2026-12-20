import {DurableObject} from 'cloudflare:workers';
import {handleMessage} from './protocol.js';
import {actorFor,view} from '../public/engine.js';
export class QuestRoom extends DurableObject {
 constructor(ctx,env){super(ctx,env);this.queue=Promise.resolve()}
 async fetch(request){if(request.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response('WebSocket required',{status:426});
 const id=new URL(request.url).pathname.split('/').pop();const pair=new WebSocketPair();const [client,server]=Object.values(pair);this.ctx.acceptWebSocket(server);server.serializeAttachment({id,token:null});return new Response(null,{status:101,webSocket:client})}
 async webSocketMessage(ws,message){
  // Serialize state mutations and persist before broadcasting; idle sockets can hibernate.
  this.queue=this.queue.catch(()=>{}).then(async()=>{
   const session=ws.deserializeAttachment();const ctx=this.ctx;
   const io={id:session.id,load:()=>ctx.storage.get('room'),save:async r=>{await ctx.storage.put('room',r);if(!await ctx.storage.getAlarm())await ctx.storage.setAlarm(Date.now()+4*60*60*1000)},attach:s=>ws.serializeAttachment(s),send:p=>{try{ws.send(JSON.stringify(p))}catch{}},broadcast:r=>{for(const peer of ctx.getWebSockets()){try{const a=peer.deserializeAttachment();if(a?.token)peer.send(JSON.stringify({type:'state',state:view(r,actorFor(r,a.token))}))}catch{}}}};
   await handleMessage(io,session,message);
  });await this.queue;
 }
 async alarm(){for(const ws of this.ctx.getWebSockets())try{ws.close(1000,'Room expired')}catch{};await this.ctx.storage.deleteAll()}
}
export default {async fetch(request,env){const url=new URL(request.url);const match=url.pathname.match(/^\/api\/room\/([A-Z2-9]{6,12})$/);if(match){if(request.headers.get('Origin')&&![url.origin,'https://nakacy0919-git.github.io'].includes(request.headers.get('Origin')))return new Response('Forbidden',{status:403});return env.ROOMS.get(env.ROOMS.idFromName(match[1])).fetch(request)}if(url.pathname.startsWith('/api/'))return new Response('Not found',{status:404});return env.ASSETS.fetch(request)}};
