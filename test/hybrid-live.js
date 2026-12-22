import assert from 'node:assert/strict';
import {shortCode,token} from '../public/engine.js';
import {RESIDENTS,ZONES} from '../public/shelter.js';
const origin=new URL(process.env.ROOM_ORIGIN||'ws://127.0.0.1:8789');
origin.protocol=origin.protocol==='https:'||origin.protocol==='wss:'?'wss:':'ws:';
const teams=Number(process.env.TEAMS||2),size=Number(process.env.TEAM_SIZE||3),id=shortCode(10),clients=[];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(fn,label){for(let i=0;i<400;i++){if(fn())return;await sleep(30)}throw Error(label+': '+JSON.stringify(clients.map(c=>c.errors)))}
async function client(){const ws=new WebSocket(new URL('/api/room/'+id,origin)),c={ws,state:null,errors:[]};clients.push(c);ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.type==='state')c.state=m.state;else c.errors.push(m.message)});await new Promise((r,j)=>{let t=setTimeout(()=>j(Error('open timeout')),10000);ws.addEventListener('open',()=>{clearTimeout(t);r()},{once:true});ws.addEventListener('error',()=>{clearTimeout(t);j(Error('connection failed'))},{once:true})});return c}
const send=(c,m)=>c.ws.send(JSON.stringify(c.asSeat===undefined?m:{...m,asSeat:c.asSeat}));
try {
 const h=await client();send(h,{type:'create',mode:'shelter',hybrid:true,token:token(),teams,size});await wait(()=>h.state,'create');assert.equal(h.state.mode,'shelter');
 const terminals=await Promise.all(Array.from({length:teams*2},async(_,i)=>{const c=await client(),team=Math.floor(i/2);c.token=h.state.teamKeys[team];send(c,{type:'team-join',token:c.token,team});await wait(()=>c.state,'join');return c}));
 const ps=Array.from({length:teams*size},(_,i)=>({get state(){return terminals[Math.floor(i/size)*2+i%2].state},ws:terminals[Math.floor(i/size)*2+i%2].ws,asSeat:i,token:terminals[Math.floor(i/size)*2+i%2].token}));
 await wait(()=>h.state.players.length===ps.length,'joined');send(h,{type:'start'});await wait(()=>ps.every(p=>p.state.status==='running'),'start');
 const round=async(n)=>{await wait(()=>h.state.missions[n].every(m=>m.done),'mission '+n);send(h,{type:'next'});await wait(()=>n===4?h.state.status==='reflection':ps.every(p=>p.state.stage===n+1),'next')};
 for(const t of h.state.shelter)for(const c of t.supportCards){assert.equal(ps[c.owner].state.shelter[0].supportCards.length,0);send(ps[c.target],{type:'s-link-support',code:c.code})}await round(0);
 for(const t of h.state.shelter)for(let i=0;i<2;i++)send(ps[t.picto[i].owner],{type:'s-draw',index:i,strokes:[[[5,5],[90,90]]]});
 await wait(()=>h.state.shelter.every(t=>t.picto.every(p=>p.strokes)),'drawing');
 for(const t of h.state.shelter)for(let i=0;i<2;i++)send(ps[t.team*size+(i+1)%size],{type:'s-guess',index:i,label:t.picto[i].label});await round(1);
 for(let i=0;i<ps.length;i++)send(ps[Math.floor(i/size)*size+(i%size+1)%size],{type:'s-roster',seat:i,fields:RESIDENTS[i%size]});await wait(()=>h.state.shelter.every(t=>Object.keys(t.roster).length===size),'rosters');
 for(let i=0;i<ps.length;i++)send(ps[i],{type:'s-confirm-roster'});await round(2);
 // Allocate one seat per team at a time so the deliberately scarce item can be requested.
 for(let j=0;j<size;j++){
  if(j===4){for(let t=0;t<teams;t++)send(ps[t*size+j],{type:'s-request',item:RESIDENTS[j].need});await wait(()=>h.state.shelter.every(t=>t.requests[RESIDENTS[j].need]),'support requests')}
  for(let t=0;t<teams;t++)send(ps[t*size+j],{type:'s-allocate',seat:t*size+j,item:RESIDENTS[j].need});
  await wait(()=>h.state.shelter.every(t=>t.allocations.some(a=>a.seat===t.team*size+j)),'allocation');
  for(let t=0;t<teams;t++)send(ps[t*size+j],{type:'s-receive',item:RESIDENTS[j].need});
 }await round(3);
 for(let i=0;i<ps.length;i++)send(ps[i],{type:'s-place',seat:i,cell:ZONES.indexOf(RESIDENTS[i%size].zone)});
 await wait(()=>h.state.shelter.every(t=>Object.keys(t.placements).length===size),'placements');
 for(let i=0;i<ps.length;i++)send(ps[i],{type:'s-agree'});
 for(let t=0;t<teams;t++){send(ps[t*size],{type:'s-facility',facility:'受付',cell:0});send(ps[t*size],{type:'s-facility',facility:'救護・相談',cell:8})}
 await round(4);const re=await client();send(re,{type:'resume',token:ps[0].token});await wait(()=>re.state,'resume');assert.equal(re.state.status,'reflection');assert(re.state.shelter[0].roster[0].confirmed);assert(clients.every(c=>c.errors.length===0));console.log('PASS: '+ps.length+' virtual residents + four shared devices + host, five sequential missions, private team state, drawing, roster, stock, shelter map and reconnect');
}finally{for(const c of clients)c.ws.close()}
