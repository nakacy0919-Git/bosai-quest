import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
import {handleMessage,allowMessage,MAX_ROOM_SOCKETS,MAX_FRAME_BYTES} from './protocol.js';
import {handleQuiz,quizActor,quizState} from './quiz-protocol.js';
import {actorFor,view} from '../public/engine.js';
const require=createRequire(import.meta.url);
const WebSocket=require('faye-websocket');
const rooms=new Map(),peers=new Map(),queues=new Map();
const root=path.resolve('public');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png'};
const server=http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost');if(url.pathname.startsWith('/api/')){res.writeHead(426);res.end();return}
const f=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));if(!f.startsWith(root+path.sep))throw Error();const data=await fs.readFile(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(data)}catch{res.writeHead(404);res.end('Not found')}});
server.on('upgrade',(req,socket,head)=>{const quiz=req.url.match(/^\/api\/quiz\/([0-9]{8})$/)?.[1];const id=quiz?'quiz:'+quiz:req.url.match(/^\/api\/room\/((?:[0-9]{8}|[A-Z2-9]{6,12}))$/)?.[1];if(!id||!WebSocket.isWebSocket(req)){socket.destroy();return}
 if((peers.get(id)?.size||0)>=MAX_ROOM_SOCKETS){socket.end('HTTP/1.1 429 Too Many Requests\r\nConnection: close\r\n\r\n');return}
 if(req.headers.origin&&req.headers.origin!=='http://'+req.headers.host){socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');return}
 const ws=new WebSocket(req,socket,head,[],{maxLength:MAX_FRAME_BYTES}), session={token:null}, budget={};if(!peers.has(id))peers.set(id,new Set());const entry={ws,session};peers.get(id).add(entry);
 const io={id:quiz||id,load:()=>rooms.get(id),save:r=>rooms.set(id,r),attach:()=>{},send:p=>ws.send(JSON.stringify(p)),broadcast:r=>{for(const p of peers.get(id)||[]){try{if(p.session.token)p.ws.send(JSON.stringify({type:'state',state:quiz?quizState(r,quizActor(r,p.session.token)):view(r,actorFor(r,p.session.token))}))}catch{try{p.ws.close(1008,'Session revoked')}catch{}}}}};
 ws.on('message',e=>{if(typeof e.data!=='string'||e.data.length>MAX_FRAME_BYTES||!allowMessage(budget)){ws.close(1008,'Message limit');return}const q=(queues.get(id)||Promise.resolve()).catch(()=>{}).then(()=>(quiz?handleQuiz:handleMessage)(io,session,e.data));queues.set(id,q)});ws.on('close',()=>{const set=peers.get(id);set?.delete(entry);if(set?.size===0){peers.delete(id);if(!rooms.has(id))queues.delete(id)}});
});
server.listen(Number(process.env.PORT||8787),process.env.HOST||'127.0.0.1',()=>console.log('BOSAI QUEST local server'));

