import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
import {handleMessage} from './protocol.js';
import {actorFor,view} from '../public/engine.js';
const require=createRequire(import.meta.url);
const WebSocket=require('faye-websocket');
const rooms=new Map(),peers=new Map(),queues=new Map();
const root=path.resolve('public');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png'};
const server=http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost');if(url.pathname.startsWith('/api/')){res.writeHead(426);res.end();return}
const f=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));if(!f.startsWith(root+path.sep))throw Error();const data=await fs.readFile(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(data)}catch{res.writeHead(404);res.end('Not found')}});
server.on('upgrade',(req,socket,head)=>{const id=req.url.match(/^\/api\/room\/([A-Z2-9]{6,12})$/)?.[1];if(!id||!WebSocket.isWebSocket(req)){socket.destroy();return}
 const ws=new WebSocket(req,socket,head), session={token:null};if(!peers.has(id))peers.set(id,new Set());const entry={ws,session};peers.get(id).add(entry);
 const io={id,load:()=>rooms.get(id),save:r=>rooms.set(id,r),attach:()=>{},send:p=>ws.send(JSON.stringify(p)),broadcast:r=>{for(const p of peers.get(id)){try{if(p.session.token)p.ws.send(JSON.stringify({type:'state',state:view(r,actorFor(r,p.session.token))}))}catch{}}}};
 ws.on('message',e=>{const q=(queues.get(id)||Promise.resolve()).catch(()=>{}).then(()=>handleMessage(io,session,e.data));queues.set(id,q)});ws.on('close',()=>peers.get(id).delete(entry));
});
server.listen(Number(process.env.PORT||8787),'0.0.0.0',()=>console.log('BOSAI QUEST local server'));
