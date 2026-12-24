// Success is derived only from authoritative state transitions, never a button press.
const STAGE_GOALS=['仲間の困りごとを解決','案内の意味が伝わった','住民の名簿を確認','物資・支援の条件を確認','避難所の条件を達成'];
const PROGRESS_WORDS=['困りごと・安否','案内','名簿','物資','避難所の条件'];
const labelForTeam=t=>'TEAM '+String.fromCharCode(65+t);
const byMission=(row,m)=>row?.find(x=>x.mission===m.mission&&x.team===m.team);
const rank={progress:1,team:2,all:3};
export function successCue(prev,next,{previewTeam=null}={}){
 if(!prev||!next||prev.id!==next.id||prev.mode!==next.mode||prev.status!=='running'||next.status!=='running'||prev.stage!==next.stage)return null;
 if(Number.isFinite(prev.revision)&&Number.isFinite(next.revision)&&next.revision<=prev.revision)return null;
 if(!prev.actor||!next.actor||!!prev.actor.host!==!!next.actor.host||prev.actor.team!==next.actor.team||prev.actor.seat!==next.actor.seat)return null;
 const host=next.actor.host&&previewTeam===null,team=previewTeam??next.actor.team;
 const changes=[];
 const maxStage=host&&next.pace==='team'?Math.min(4,Math.max(...next.teamStages)):next.stage;
 for(let stage=0;stage<=maxStage;stage++){
  const before=prev.missions?.[stage]||[],row=next.missions?.[stage]||[];
  const relevant=row.filter(m=>host||m.team===team);
  if(!relevant.length)continue;
  const old=relevant.map(m=>byMission(before,m));
  if(old.some(m=>!m))continue;
  const completed=relevant.filter((m,i)=>m.done&&!old[i].done);
  const delta=relevant.reduce((n,m,i)=>n+(next.mode==='shelter'?Math.max(0,m.connected-old[i].connected):Number(m.done&&!old[i].done)),0);
  const done=relevant.filter(m=>m.done).length;
  const scopeDone=relevant.every(m=>m.done)&&old.some(m=>!m.done);
  const progress=relevant.reduce((n,m)=>n+(next.mode==='shelter'?m.connected:Number(m.done)),0);
  const total=relevant.reduce((n,m)=>n+(next.mode==='shelter'?m.required:1),0);
  const number='MISSION '+String(stage+1).padStart(2,'0');
  const title=next.mode==='shelter'?row[0].title:'情報カード協力ゲーム';
  if(scopeDone){
   changes.push({kind:host?'all':'team',number,headline:host?'全チームクリア！':'ミッションクリア！',detail:title,caption:host?'全員の協力が実を結びました':'仲間とつないだ力が、未来を守る。',progress:host?done:progress,total:host?relevant.length:total,unit:host?'チーム':next.mode==='shelter'?PROGRESS_WORDS[stage]:'課題',stage});
  }else if(completed.length){
   const names=[...new Set(completed.map(m=>labelForTeam(m.team)))];
   changes.push({kind:'team',number,headline:host&&next.mode==='shelter'?'チームクリア！':'課題クリア！',detail:host?names.join('・')+' が達成':completed.length===1?completed[0].title:completed.length+'件の課題を解決',caption:'協力が、確かな一歩につながりました。',progress:done,total:relevant.length,unit:host?'達成':'課題',stage});
  }else if(delta>0){
   const affected=relevant.filter((m,i)=>m.connected>old[i].connected);
   changes.push({kind:'progress',number,headline:delta===1?'課題解決！':delta+'つの課題を解決！',detail:next.mode==='shelter'?(stage===4?'避難所の配置・設備条件が前進':STAGE_GOALS[stage]):'課題を解決',caption:host?affected.map(m=>labelForTeam(m.team)).join('・')+' の協力が前進':'一歩ずつ、誰も取り残さない町へ。',progress,total,unit:PROGRESS_WORDS[stage]||'課題',stage});
  }
 }
 return changes.sort((a,b)=>rank[b.kind]-rank[a.kind]||b.stage-a.stage)[0]??null;
}
export function connectionGained(prev,next,{previewTeam=null}={}){
 if(!prev||prev.id!==next.id||prev.stage!==next.stage||prev.mode!==next.mode||prev.status!=='running'||next.status!=='running'||prev.revision>=next.revision||prev.actor?.team!==next.actor?.team||prev.actor?.seat!==next.actor?.seat||!!prev.actor?.host!==!!next.actor?.host)return false;
 const host=next.actor.host&&previewTeam===null,team=previewTeam??next.actor.team;
 const filter=c=>host||c.from===team||c.to===team;
 return (next.connections||[]).filter(filter).length>(prev.connections||[]).filter(filter).length;
}
// One quiet, reusable audio graph. Only a trusted user gesture unlocks playback.
export function createCueAudio(enabled){
 let ctx=null,bus=null,voices=[],lastTime=-Infinity,lastRank=0,unlockAt=-Infinity,resumePromise=null;
 const Audio=()=>window.AudioContext||window.webkitAudioContext;
 function stop(){for(const voice of voices){try{voice.stop()}catch{}}voices=[]}
 function unlock(){if(!enabled())return;unlockAt=performance.now();try{const A=Audio();if(!A)return;if(!ctx||ctx.state==='closed'){ctx=new A();bus=ctx.createDynamicsCompressor();bus.threshold.value=-18;bus.knee.value=18;bus.ratio.value=5;bus.connect(ctx.destination)}if(ctx.state==='suspended'||ctx.state==='interrupted')resumePromise=ctx.resume().catch(()=>{})}catch{}}
 function play(type){
  if(!enabled()||!ctx)return;if(ctx.state!=='running'){if(resumePromise&&performance.now()-unlockAt<500){const requested=performance.now();resumePromise.then(()=>{if(ctx.state==='running'&&performance.now()-requested<750)play(type)})}return;}
  const priority={tap:0,event:0,progress:1,team:2,all:3}[type]??0,now=ctx.currentTime;
  if(now-lastTime<.55&&priority<=lastRank)return;
  lastTime=now;lastRank=priority;stop();
  const themes={
   tap:[[523.25,0,.19,.045],[783.99,.09,.20,.04]],
   event:[[392,0,.22,.045],[493.88,.15,.25,.035],[587.33,.30,.34,.03]],
   progress:[[523.25,0,.28,.075],[659.25,.10,.30,.065],[783.99,.20,.42,.065],[1046.5,.38,.53,.055],[659.25,.38,.50,.026]],
   team:[[523.25,0,.36,.065],[659.25,.12,.34,.06],[783.99,.24,.42,.06],[1046.5,.38,.48,.06],[880,.60,.58,.053],[1046.5,.76,.80,.06],[523.25,.76,.82,.04],[659.25,.76,.82,.036],[783.99,.76,.82,.034]],
   all:[[392,0,.34,.06],[523.25,.10,.32,.06],[659.25,.22,.36,.055],[783.99,.34,.43,.055],[1046.5,.49,.55,.055],[880,.68,.54,.05],[1046.5,.9,1.03,.064],[523.25,.9,1,.037],[659.25,.9,1,.033],[783.99,.9,1,.03]]
  };
  try{for(const [f,offset,duration,volume] of themes[type]||themes.tap){
   const o=ctx.createOscillator(),g=ctx.createGain(),start=now+offset;
   o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(volume,start+.025);g.gain.exponentialRampToValueAtTime(.0001,start+duration);
   o.connect(g);g.connect(bus);voices.push(o);o.onended=()=>{o.disconnect();g.disconnect();voices=voices.filter(v=>v!==o)};o.start(start);o.stop(start+duration+.02);
  }}catch{}
 }
 return {unlock,play,stop};
}
export function createCelebration({audio,dialog}){
 let active=null,timer=0,kind=null,started=0;
 const clear=()=>{clearTimeout(timer);active?.remove();active=null;kind=null};
 const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text!==undefined)e.textContent=text;return e};
 function show(cue){
  if(!cue)return;
  // Prioritize a completed mission over a cluster of fast partial updates.
  if(active&&rank[cue.kind]<rank[kind]&&performance.now()-started<1800)return;
  clear();kind=cue.kind;started=performance.now();
  const el=make('div','bq-victory bq-victory--'+cue.kind);active=el;el.setAttribute('role','status');el.setAttribute('aria-live','polite');el.setAttribute('aria-atomic','true');
  const bg=make('div','bq-victory-shade'),rays=make('div','bq-victory-rays'),particles=make('div','bq-victory-particles');for(const node of [bg,rays,particles])node.setAttribute('aria-hidden','true');
  const count=cue.kind==='progress'?14:30;
  for(let i=0;i<count;i++){const p=make('i','bq-victory-particle');const a=i*Math.PI*2/count,dist=(cue.kind==='progress'?95:155)+(i%4)*18;p.style.setProperty('--dx',Math.cos(a)*dist+'px');p.style.setProperty('--dy',Math.sin(a)*dist+'px');p.style.setProperty('--turn',(i%2?1:-1)*(130+i*11)+'deg');p.style.setProperty('--delay',(i%5)*25+'ms');particles.append(p)}
  const panel=make('div','bq-victory-panel');
  const seal=make('div','bq-victory-symbol','✓');seal.setAttribute('aria-hidden','true');const ring=make('div','bq-victory-ring');ring.setAttribute('aria-hidden','true');seal.append(ring);
  const eyebrow=make('div','bq-victory-kicker',cue.number+'  ·  '+(cue.kind==='progress'?'STEP SOLVED':cue.kind==='all'?'ALL TEAMS CLEAR':'MISSION CLEAR'));
  const meter=make('div','bq-victory-meter');meter.append(make('strong','',String(cue.progress)),make('span','',' / '+cue.total+' '+cue.unit));
  const line=make('div','bq-victory-bar');line.setAttribute('aria-hidden','true');const fill=make('i','');fill.style.width=Math.min(100,Math.max(0,cue.progress/Math.max(1,cue.total)*100))+'%';line.append(fill);
  panel.append(seal,eyebrow,make('strong','bq-victory-title',cue.headline),make('p','bq-victory-detail',cue.detail),meter,line,make('p','bq-victory-caption',cue.caption));
  el.append(bg,rays,particles,panel);
  // A manual popover is non-modal and can appear above a QR scanner / input dialog.
  if(typeof el.showPopover==='function'){el.setAttribute('popover','manual');document.body.append(el);try{el.showPopover()}catch{el.removeAttribute('popover');(dialog?.open?dialog:document.body).append(el)}}else(dialog?.open?dialog:document.body).append(el);
  audio.play(cue.kind);
  timer=setTimeout(()=>{if(active===el)clear()},cue.kind==='progress'?2500:3650);
 }
 return {show,clear};
}
