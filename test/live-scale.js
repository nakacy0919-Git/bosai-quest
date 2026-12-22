import assert from 'node:assert/strict';
import {shortCode,token} from '../public/engine.js';

// Run against the local development server by default, or an explicitly
// supplied Worker origin (HTTPS/WSS). Each run uses a fresh training room.
const origin = new URL(process.env.ROOM_ORIGIN || 'ws://127.0.0.1:8789');
assert(['http:', 'https:', 'ws:', 'wss:'].includes(origin.protocol));
assert(!origin.username && !origin.password && origin.pathname === '/' && !origin.search && !origin.hash);
origin.protocol = ['https:', 'wss:'].includes(origin.protocol) ? 'wss:' : 'ws:';
const sizes = process.env.TEAM_SIZE ? [Number(process.env.TEAM_SIZE)] : [5,6];
const pause = ms => new Promise(r => setTimeout(r, ms));
async function run(size) {
  assert([5,6].includes(size));
  const clients = [], id = shortCode(10);
  async function client() {
    const ws = new WebSocket(new URL('/api/room/'+id,origin));
    const c = {ws,state:null,errors:[]}; clients.push(c);
    ws.addEventListener('message', e => {
      const m = JSON.parse(e.data);
      if (m.type === 'state') c.state = m.state;
      else if (m.type === 'error') c.errors.push(m.message);
    });
    await new Promise((resolve,reject) => {
      const timer = setTimeout(()=>reject(Error('WebSocket open timeout')),10000);
      ws.addEventListener('open',()=>{clearTimeout(timer);resolve()},{once:true});
      ws.addEventListener('error',()=>{clearTimeout(timer);reject(Error('WebSocket connection failed'))},{once:true});
    });
    return c;
  }
  async function wait(fn,label) {
    for(let i=0;i<300;i++){if(fn())return;await pause(30)}
    throw Error(label+' timed out: '+JSON.stringify(clients.map(c=>c.errors)));
  }
  const send=(c,m)=>c.ws.send(JSON.stringify(m));
  try {
    const host = await client();
    send(host,{type:'create',token:token(),teams:5,size});
    await wait(()=>host.state,'create');
    const players = await Promise.all(Array.from({length:5*size},async(_,seat)=>{
      const c=await client(), t=token();
      send(c,{type:'join',seat,team:Math.floor(seat/size),size,name:'Training '+seat,token:t});
      await wait(()=>c.state,'join '+seat);
      return {c,t,seat};
    }));
    await wait(()=>host.state.players.length===5*size,'all joins');
    send(host,{type:'start'});
    await wait(()=>players.every(p=>p.c.state.status==='running'),'start');
    for(const p of players) {
      assert.equal(p.c.state.actor.seat,p.seat);
      assert(p.c.state.cards.every(card=>card.owner===p.seat));
      assert(p.c.state.players.every(player=>!('token' in player)));
      assert(p.c.state.cards.every(card=>!card.code));
    }
    const sources=players.filter(p=>p.c.state.cards[0].role>0);
    // Select an allowed communication method using the host's role preview.
    for(const p of sources){
      const problem=host.state.cards.find(c=>c.stage===0&&c.role===0&&c.team===Math.floor(p.seat/size));
      send(p.c,{type:'offer',card:p.c.state.cards[0].id,method:problem.profile.methods[0],confirmed:true});
    }
    await wait(()=>sources.every(p=>p.c.state.cards[0].code),'concurrent offers');
    const wrongSource=players[size+1].c.state.cards[0];
    const resident=players[0].c;
    send(resident,{type:'connect',problem:resident.state.cards[0].id,code:wrongSource.code,confirmed:true});
    await wait(()=>resident.errors.length===1,'cross-team rejection');
    assert.equal(host.state.missions[0][0].connected,0);
    for(const p of sources){
      const owner=players[Math.floor(p.seat/size)*size].c;
      send(owner,{type:'connect',problem:owner.state.cards[0].id,code:p.c.state.cards[0].code,confirmed:true});
    }
    await wait(()=>host.state.missions[0].every(m=>m.ready),'all team connections');
    await wait(()=>players.every(p=>p.c.state.missions[0].every(m=>m.ready)),'all team broadcasts');
    players[0].c.ws.close();
    const re=await client();send(re,{type:'resume',token:players[0].t});
    await wait(()=>re.state,'resume');
    assert.equal(re.state.actor.seat,0);
    assert.equal(re.state.missions[0][0].connected,size-1);
    assert.equal(host.errors.length,0);
    assert.equal(players.reduce((sum,p)=>sum+p.c.errors.length,0),1);
    console.log('PASS: '+5*size+' players + host, concurrent join/offer/connect, cross-team rejection, private views, broadcast and reconnect');
  } finally {for(const c of clients)c.ws.close()}
}
for(const size of sizes)await run(size);
