// Local-only review state. Uses the same authoritative rules and scoped views as the Worker.
import {makeRoom,apply,view,actorFor,teamName,missionState,shortCode} from './engine.js?v=20261227community';
import {residentAt,ZONES,ZONE_CAPACITY,SHELTER_STAGES,incidentFor,LAYOUT_FACILITY_RULES,compatibleMethods} from './shelter.js?v=20261227community';
import {STAGES,scenario} from './data.js?v=20261222d';
import {paperReceipt} from './picto-model.js?v=20261223b';
export function reviewRoom(config={}){
 return makeRoom({teams:2,size:3,mode:'shelter',scenarioMode:'standard',...config,id:'REVIEW-'+shortCode(4),rehearsal:true});
}
export function reviewActor(room,role){
 if(role==='host')return {host:true};
 if(typeof role!=='string')throw Error('参加者が不正です');
 const m=role.match(/^(seat|team):(\d+)$/);
 if(!m)throw Error('参加者が不正です');
 const n=Number(m[2]);
 if(m[1]==='team'){
  if(!room.hybrid||n>=room.teams)throw Error('チームが不正です');
  return actorFor(room,room.teamKeys[n]);
 }
 if(room.hybrid||n>=room.teams*room.size)throw Error('席が不正です');
 return actorFor(room,'demo-seat-'+n);
}
export function reviewView(room,role){return view(room,reviewActor(room,role))}
export function reviewApply(room,role,action){return apply(room,reviewActor(room,role),action)}
export function reviewRoles(room){
 return [{id:'host',label:'ホスト・進行役'},...Array.from({length:room.hybrid?room.teams:room.teams*room.size},(_,i)=>room.hybrid?
 {id:'team:'+i,label:'TEAM '+teamName(i)+' · 共有端末'}:{id:'seat:'+i,label:'TEAM '+teamName(Math.floor(i/room.size))+' · 席 '+(i%room.size+1)})]
}
export function stageNames(room){return (room.mode==='shelter'?SHELTER_STAGES:STAGES).map(s=>s.name)}
// Synthetic inputs are explicitly marked as review data. No direct mutation of progress.
export function demoMission(room){
 if(room.status==='lobby')apply(room,{host:true},{type:'start'});
 if(room.status==='briefing')apply(room,{host:true},{type:'s-start-missions',confirm:true});
 if(room.status!=='running')throw Error('進行中のミッションがありません');
 const act=(s,a)=>apply(room,actorFor(room,'demo-seat-'+s),a);
 if(room.mode!=='shelter'){
  for(let i=0;i<room.teams*room.waves;i++){
   if(missionState(room,room.stage,i).done)continue;
   const cards=room.cards.filter(c=>c.stage===room.stage&&c.mission===i);
   const problem=cards.find(c=>c.role===0),method=scenario(room.stage,room.teams,i,room.pack).profile.methods[0];
   for(const c of cards.filter(c=>c.role>0&&!c.used)){
    act(c.owner,{type:'offer',card:c.id,method,confirmed:true});
    act(problem.owner,{type:'connect',problem:problem.id,code:c.code,confirmed:true});
   }
   act(problem.owner,{type:'resolve',problem:problem.id,choice:room.plans.find(p=>p.stage===room.stage&&p.mission===i).options.find(o=>o.correct).key,confirmed:true});
  }
  return;
 }
 for(const t of room.shelter){
  if(room.pace==='team'&&t.stage!==room.stage)continue;
  const base=t.team*room.size,ss=Array.from({length:room.size},(_,i)=>base+i),other=s=>base+(s-base+1)%room.size;
  // Make up unfinished prerequisites as well, allowing recovery from an intentionally skipped mission.
  for(const card of t.supportCards.filter(c=>!c.used)){if(room.rolePlay&&!card.offer?.accepted){if(!card.offer)act(card.owner,{type:'s-offer-support',id:card.id,seat:card.target,method:compatibleMethods(room,card.owner,card.target)[0]});act(card.target,{type:'s-accept-support',id:card.id,choice:card.title})}act(card.target,{type:'s-link-support',code:card.code})}
  if(room.stage>=1)for(let i=0;i<t.picto.length;i++){
   const p=t.picto[i];if(p.verifiedBy!==null)continue;
   if(!p.strokes)act(p.owner,{type:'s-draw',index:i,strokes:room.hybrid?paperReceipt():[[[18,20],[82,20],[82,80],[18,80],[18,20]],[[34,50],[66,50]]]});
   act(other(p.owner),{type:'s-guess',index:i,label:p.label});
  }
  if(room.stage>=2)for(const s of ss)if(!t.roster[s]?.confirmed){
   act(other(s),{type:'s-roster',seat:s,fields:residentAt(room,s),method:compatibleMethods(room,other(s),s)[0]});act(s,{type:'s-confirm-roster'});
  }
  if(room.stage>=3){
   // Release nonessential unconfirmed allocations before meeting all confirmed needs.
   for(const a of [...t.allocations])if(!a.confirmed&&a.item!==residentAt(room,a.seat).need)act(other(a.seat),{type:'s-return',seat:a.seat,item:a.item});
   for(const s of ss){
    const item=residentAt(room,s).need;
    if(!t.allocations.some(a=>a.seat===s&&a.item===item)){
     if(t.stock[item]===t.allocations.filter(a=>a.item===item).length)act(other(s),{type:'s-request',item});
     act(other(s),{type:'s-allocate',seat:s,item});
    }
    if(!t.allocations.some(a=>a.seat===s&&a.item===item&&a.confirmed))act(s,{type:'s-receive',item});
   }
  }
  if(room.stage>=4){
   for(const s of ss){
    if(t.agreements[s])continue;
    const z=residentAt(room,s).zone;
    const cell=ZONES.findIndex((v,i)=>v===z&&((!room.layoutVersion&&room.scenarioMode==='standard')||Object.entries(t.placements).filter(([k,c])=>Number(k)!==s&&c===i).length<ZONE_CAPACITY[i]));
    if(cell<0)throw Error('配置先がありません。既存の配置を調整してください。');
    act(other(s),{type:'s-place',seat:s,cell});act(s,{type:'s-agree'});
   }
   for(const [facility,rule] of Object.entries(LAYOUT_FACILITY_RULES))act(base,{type:'s-facility',facility,cell:rule.cells[0]});
  }
  for(let k=0;k<=room.stage;k++){
   const e=incidentFor(t,k);if(!e||e.resolved)continue;
   if(k===0||k===3&&!e.item){
    for(const s of ss)if(!e.resolved&&!e.confirmations.includes(s))act(s,{type:'s-event',stage:k,confirmed:true});
   }else if(k===2)act(other(e.target),{type:'s-event',stage:k,confirmed:true});
   else if(k===4)act(base,{type:'s-event',stage:k,confirmed:true});
  }
 }
}
export function jumpTo(room,target){
 const total=stageNames(room).length;
 if(!Number.isInteger(target)||target<0||target>total)throw Error('ミッションが不正です');
 if(room.status==='lobby')apply(room,{host:true},{type:'start'});
 if(room.status==='briefing')apply(room,{host:true},{type:'s-start-missions',confirm:true});
 if(room.status!=='running'||room.stage>target)throw Error('前の章に戻るには新しいレビューを開始してください。');
 while(room.status==='running'&&room.stage<target){demoMission(room);apply(room,{host:true},{type:'next'})}
 if(target===total&&room.status==='running'){demoMission(room);apply(room,{host:true},{type:'next'})}
}
