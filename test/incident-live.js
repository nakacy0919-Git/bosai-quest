import assert from 'node:assert/strict';
import {shortCode,token} from '../public/engine.js';
import {RESIDENTS,ZONES,ZONE_CAPACITY} from '../public/shelter.js';
const origin=new URL(process.env.ROOM_ORIGIN||'ws://127.0.0.1:8789');
origin.protocol=origin.protocol==='https:'||origin.protocol==='wss:'?'wss:':'ws:';
const teams=Number(process.env.TEAMS||2),size=Number(process.env.TEAM_SIZE||3),id=shortCode(10),clients=[];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(fn,label){for(let i=0;i<400;i++){if(fn())return;await sleep(30)}throw Error(label+': '+JSON.stringify(clients.map(c=>c.errors)))}
async function client(){const ws=new WebSocket(new URL('/api/room/'+id,origin)),c={ws,state:null,errors:[]};clients.push(c);ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.type==='state')c.state=m.state;else c.errors.push(m.message)});await new Promise((r,j)=>{let t=setTimeout(()=>j(Error('open timeout')),10000);ws.addEventListener('open',()=>{clearTimeout(t);r()},{once:true});ws.addEventListener('error',()=>{clearTimeout(t);j(Error('connection failed'))},{once:true})});return c}
const send=(c,m)=>c.ws.send(JSON.stringify(m));
try {
 const h=await client();send(h,{type:'create',mode:'shelter',scenarioMode:process.env.SCENARIO_MODE||'standard',token:token(),teams,size});await wait(()=>h.state,'create');assert.equal(h.state.mode,'shelter');
 const ps=await Promise.all(Array.from({length:teams*size},async(_,seat)=>{const c=await client();c.token=token();send(c,{type:'join',token:c.token,seat,team:Math.floor(seat/size),size,name:'Training '+seat});await wait(()=>c.state,'join');return c}));
 await wait(()=>h.state.players.length===ps.length,'joined');send(h,{type:'start'});await wait(()=>ps.every(p=>p.state.status==='running'),'start');
 const event=async(n)=>{send(h,{type:'event'});await wait(()=>h.state.events.some(e=>e.stage===n)&&ps.every(p=>p.state.events.some(e=>e.stage===n)),'event '+n)};const confirm=(p,n)=>send(p,{type:'s-event',stage:n,confirmed:true});
 const round=async(n)=>{await wait(()=>h.state.missions[n].every(m=>m.done),'mission '+n);send(h,{type:'next'});await wait(()=>n===4?h.state.status==='reflection':ps.every(p=>p.state.stage===n+1),'next')};
 await event(0);for(let i=0;i<ps.length;i++){assert.equal(ps[i].state.shelter.length,1);assert.equal(ps[i].state.actor.seat,i);send(ps[Math.floor(i/size)*size+(i%size+1)%size],{type:'s-seen',seat:i,confirmed:true,method:'gesture',need:ps[i].state.resident.need,code:ps[i].state.peerCode,skill:ps[i].state.resident.skill})}await wait(()=>h.state.shelter.every(t=>Object.keys(t.seen).length===size),'all seen');for(let t=0;t<teams;t++){confirm(ps[t*size],0);confirm(ps[t*size+1],0)}await round(0);await event(1);
 for(const t of h.state.shelter)for(let i=0;i<t.picto.length;i++)send(ps[t.picto[i].owner],{type:'s-draw',index:i,strokes:[[[5,5],[90,90]]]});
 await wait(()=>h.state.shelter.every(t=>t.picto.every(p=>p.strokes)),'drawing');
 for(const t of h.state.shelter)for(let i=0;i<t.picto.length;i++)send(ps[t.team*size+(i+1)%size],{type:'s-guess',index:i,label:t.picto[i].label});await round(1);
 for(let i=0;i<ps.length;i++)send(ps[Math.floor(i/size)*size+(i%size+1)%size],{type:'s-roster',seat:i,fields:ps[i].state.resident});await wait(()=>h.state.shelter.every(t=>Object.keys(t.roster).length===size),'rosters');
 for(let i=0;i<ps.length;i++)send(ps[i],{type:'s-confirm-roster'});await wait(()=>h.state.missions[2].every(m=>m.done),'base roster');await event(2);for(const t of h.state.shelter)send(ps[t.incidents[2].target],{type:'s-confirm-roster'});await wait(()=>h.state.shelter.every(t=>t.roster[t.incidents[2].target].confirmed),'reviewed roster');for(const t of h.state.shelter)confirm(ps[t.team*size+(t.incidents[2].target%size+1)%size],2);await round(2);await event(3);
 // Allocate one seat per team at a time so the deliberately scarce item can be requested.
 for(let j=0;j<size;j++){
  const need=t=>ps[t.team*size+j].state.resident.need;
  const lacking=h.state.shelter.filter(t=>t.stock[need(t)]===t.allocations.filter(a=>a.item===need(t)).length);
  for(const t of lacking)send(ps[t.team*size+j],{type:'s-request',item:need(t)});
  if(lacking.length)await wait(()=>lacking.every(t=>{const now=h.state.shelter[t.team],item=need(t);return now.stock[item]>now.allocations.filter(a=>a.item===item).length}),'support requests');
  for(const t of h.state.shelter)send(ps[t.team*size+j],{type:'s-allocate',seat:t.team*size+j,item:need(t)});
  await wait(()=>h.state.shelter.every(t=>t.allocations.some(a=>a.seat===t.team*size+j)),'allocation');
  for(const t of h.state.shelter)send(ps[t.team*size+j],{type:'s-receive',item:need(t)});
 }await round(3);await event(4);
 for(let j=0;j<size;j++){
  for(const t of h.state.shelter){const i=t.team*size+j,z=ps[i].state.resident.zone,cell=ZONES.findIndex((v,k)=>v===z&&Object.values(t.placements).filter(x=>x===k).length<ZONE_CAPACITY[k]);send(ps[i],{type:'s-place',seat:i,cell})}
  await wait(()=>h.state.shelter.every(t=>Object.keys(t.placements).length===j+1),'placement '+j);
 }
 await wait(()=>h.state.shelter.every(t=>Object.keys(t.placements).length===size),'placements');
 for(let i=0;i<ps.length;i++)send(ps[i],{type:'s-agree'});
 for(let t=0;t<teams;t++){send(ps[t*size],{type:'s-facility',facility:'受付',cell:0});send(ps[t*size],{type:'s-facility',facility:'救護・相談',cell:8})}
 await wait(()=>h.state.shelter.every(t=>t.facilities['受付']===0),'reception');for(let t=0;t<teams;t++)confirm(ps[t*size],4);await round(4);assert.equal(h.state.events.length,5);assert(h.state.events.every(e=>e.teams.every(t=>t.resolved)));const re=await client();send(re,{type:'resume',token:ps[0].token});await wait(()=>re.state,'resume');assert.equal(re.state.status,'reflection');assert(re.state.shelter[0].roster[0].confirmed);assert(clients.every(c=>c.errors.length===0));console.log('PASS: '+ps.length+' players + host, five sequential missions with five incidents, private team state, drawing, roster, stock, shelter map and reconnect');
}finally{for(const c of clients)c.ws.close()}
