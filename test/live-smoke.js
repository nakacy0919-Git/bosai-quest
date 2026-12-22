import assert from 'node:assert/strict';
const port=process.env.PORT||8789,id='TESTABCD', clients=[];
async function client(){let ws=new WebSocket('ws://127.0.0.1:'+port+'/api/room/'+id);const obj={ws,state:null,errors:[]};clients.push(obj);ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.type==='state')obj.state=m.state;else obj.errors.push(m.message)};await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});return obj;}
async function wait(fn){for(let i=0;i<100;i++){if(fn())return;await new Promise(r=>setTimeout(r,20))}throw Error('timeout '+JSON.stringify(clients.map(c=>c.errors)))}
const send=(c,m)=>c.ws.send(JSON.stringify(m)),tok=()=>crypto.randomUUID().replaceAll('-','');
try {
 const h=await client(),ht=tok();send(h,{type:'create',token:ht,teams:2,size:3});await wait(()=>h.state);
 const players=[];for(let i=0;i<6;i++){const c=await client(),t=tok();players.push({c,t});send(c,{type:'join',seat:i,team:Math.floor(i/3),size:3,name:'P'+i,token:t});await wait(()=>c.state)}
 await wait(()=>h.state.players.length===6);send(h,{type:'start'});await wait(()=>players.every(p=>p.c.state.status==='running'));
 const problem=players[0].c.state.cards[0],source=players[1].c,card=source.state.cards[0];assert.equal(card.mission,undefined);assert(!card.code);
 send(source,{type:'offer',card:card.id,method:'gesture',confirmed:true});await wait(()=>source.state.cards[0].code);send(players[0].c,{type:'connect',problem:problem.id,code:source.state.cards[0].code,confirmed:true});await wait(()=>h.state.missions[0][0].connected===1);await wait(()=>players.every(p=>p.c.state.missions[0][0].connected===1));assert.equal(h.state.cards.length,18);
 const re=await client();send(re,{type:'resume',token:players[0].t});await wait(()=>re.state);assert.equal(re.state.missions[0][0].connected,1);
 console.log('PASS: host + 6 independent WebSocket clients, private card views, offer/connect, broadcast, resume');
}finally{for(const c of clients)c.ws.close()}
