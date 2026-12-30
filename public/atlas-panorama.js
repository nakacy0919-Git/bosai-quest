import {MITIGATION_EXHIBITS} from './atlas-mitigation.js?v=mitigation1';
import {mitigationRoom} from './atlas-mitigation-view.js?v=mitigation1';
import {records} from './atlas-archive.js';
import {VOL4_EXHIBITS} from './atlas-vol4.js?v=lab4-release';
// A procedural cylindrical observatory: no raster backdrop or rendered screenshot.
// Screen rectangles are projected from a cylinder onto the camera plane. All charts use the same exhibit records as the detail gallery.
import {JAPAN_RINGS} from './atlas-japan.js';
import {SECTORS,GAME_COUNTS} from './atlas-room.js?v=20261229observatory';
import {STAT_EXHIBITS} from './atlas-statistics.js?v=20261229observatory';
import {GALLERY,ATLAS_STATS,REGION_ROWS} from './atlas-data.js?v=20261229atlas';

const order=['hazards','weather-data','data','prepare-data','shelter-data','info','parks','town','library','mitigation'];
export const ROOM_SECTORS=order.map(id=>{if(id==='mitigation')return {id,label:['減災の取り組み','Risk reduction'],ids:MITIGATION_EXHIBITS.map(c=>c.id)};const s=SECTORS.find(s=>s.id===id);return id==='library'?{...s,label:['災害資料集','Archive'],ids:records.map(r=>r.id)}:{...s,ids:[...s.ids,...VOL4_EXHIBITS.filter(v=>v.sector===id).map(v=>v.id)]}});
const byId=new Map([...STAT_EXHIBITS,...GALLERY].map(c=>[c.id,c]));
const shortLabels={
 hazards:['地震・火災','Quake & fire'], 'weather-data':['気象・水害','Weather'], data:['統計データ','Data atlas'],
 'prepare-data':['家庭の備え','Preparedness'],'shelter-data':['学校・避難所','Shelters'],info:['多文化共生','Inclusion'],parks:['防災公園','Parks'],town:['まちの防災','Resilient town'],mission:['72時間ミッション','72h missions'],library:['災害資料集','Archive'],mitigation:['減災の取り組み','Risk reduction']
};
const symbols={hazards:'⌁','weather-data':'☂',data:'▥','prepare-data':'⌂','shelter-data':'▦',info:'◎',parks:'◇',town:'▤',mission:'✚',library:'▧'};
const descriptors={
 hazards:['地震・火災の発生動向','Earthquake & fire trends'],'weather-data':['大雨・水害・暑さの変化','Rain, floods & heat'],data:['日本の災害と備えを知る','Disaster data across Japan'],'prepare-data':['家庭でできる防災対策','Preparing at home'],'shelter-data':['学校・地域の防災力','School & community readiness'],info:['外国人とともに備える','Prepare across languages'],parks:['身近な公園の防災機能','Disaster-ready parks'],town:['日常に隠れた防災設備','Infrastructure for emergencies'],mission:['協力して72時間を乗り越える','Cooperate through 72 hours'],library:['災害資料集','Archive'],mitigation:['写真と映像で学ぶ減災','Risk reduction in photos & videos']
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=(c,lang)=>c?.[lang==='ja'?0:1]??'';
const number=(n,lang)=>Number(n).toLocaleString(lang==='ja'?'ja-JP':'en-US',{maximumFractionDigits:2});
const C=['#16cfff','#ffcf68','#56e4cd','#a5c3fa','#bb99e8','#ee9a97','#72a6b7','#8cba82'];
const t=(lang,ja,en)=>lang==='ja'?ja:en;
const get=(id,exhibits)=>exhibits?.find(c=>c.id===id)??byId.get(id);
export const label=(s,lang)=>P(shortLabels[s.id]??s.label,lang);
export const angleText=i=>String(Math.round(i*360/ROOM_SECTORS.length)).padStart(3,'0')+'°';
const circle=(a,n=ROOM_SECTORS.length)=>(a%n+n)%n;
const keyRow=c=>c.chartType==='line'?c.rows.at(-1):c.rows.reduce((a,r)=>r[2]>a[2]?r:a);
const sum=c=>c.rows.reduce((a,r)=>a+r[2],0);

export function chartData(c,lang){
 if(c.chart==='stat')return {rows:c.rows.map(r=>[r[lang==='ja'?0:1],r[2]]),type:c.chartType,max:c.max??(c.unit[0]==='%'?100:undefined),unit:P(c.unit,lang),period:P(c.period,lang),approx:c.approx};
 if(c.chart==='trend')return {rows:ATLAS_STATS.residents.history.map(([year,n])=>[String(year),n]),type:'line',unit:t(lang,'人','people'),period:t(lang,'2026年6月末まで','Through June 2026')};
 if(c.chart==='nationality')return {rows:ATLAS_STATS.residents.nationality.map(([ja,en,n])=>[t(lang,ja,en),n]),type:'bar',unit:t(lang,'人','people'),period:t(lang,'2026年6月末','June 2026')};
 if(c.chart==='prefecture')return {rows:REGION_ROWS.map(([ja,en,n])=>[t(lang,ja,en),n]),type:'bar',unit:t(lang,'人','people'),period:t(lang,'2026年6月末','June 2026')};
 return null;
}
function graph(c,lang,kind=''){
 const d=chartData(c,lang);
 if(!d)return '';
 return '<canvas class="p-chart '+kind+'" aria-hidden="true" data-graph="'+esc(c.id)+'"></canvas>';
}
function graphButton(c,lang,{kind='',title,limit}={}){
 const d=chartData(c,lang);
 if(!d)return '<button class="p-chart-block p-text-chart" data-card="'+esc(c.id)+'"><span>'+esc(P(c.title,lang))+'</span><strong>'+esc(c.chart==='downloads'?t(lang,'約198万','≈1.98M'):c.chart==='languages'?'15':c.quizCount??'')+'</strong><small>'+esc(P(c.question,lang))+'</small></button>';
 return '<button class="p-chart-block '+kind+'" data-card="'+esc(c.id)+'" aria-label="'+esc(P(c.title,lang)+' '+d.period+' '+d.rows.map(r=>r.join(' ')).join(', '))+'"><span class="p-chart-title">'+esc(title??P(c.title,lang))+' </span><small>'+esc(d.period+' · '+d.unit)+'</small>'+graph(c,lang,kind)+'</button>';
}
function metric(c,lang,title){
 const d=chartData(c,lang);
 let value,sub;
 if(c.chart==='stat'){const r=keyRow(c);value=(c.approx?t(lang,'約','≈ '):'')+number(c.chartType==='donut'?sum(c):r[2],lang);sub=(c.chartType==='donut'?t(lang,'合計','Total'):r[lang==='ja'?0:1])+' · '+P(c.unit,lang)}
 else if(c.chart==='trend'){value=number(ATLAS_STATS.residents.total,lang);sub=t(lang,'2026年6月末 · 人','June 2026 · people')}
 else if(c.chart==='downloads'){value=t(lang,'約198万','≈1.98M');sub=t(lang,'2026年11月末 · DL','Nov. 2026 · DL')}
 else if(c.chart==='languages'){value='15';sub=t(lang,'言語版','Language versions')}
 else{value=c.quizCount??'↗';sub=c.quizCount?t(lang,'収録項目','Items'):P(c.question,lang)}
 return '<button class="p-metric" data-card="'+esc(c.id)+'"><span>'+esc(title??P(c.title,lang))+' </span><small>'+esc(sub)+'</small><strong>'+esc(value)+'</strong></button>';
}
function ringChart(c,lang){
 const d=chartData(c,lang);if(!d)return graphButton(c,lang);
 const total=d.rows.reduce((a,r)=>a+r[1],0);
 return '<button class="p-donut-block" data-card="'+esc(c.id)+'"><span class="p-chart-title">'+esc(P(c.title,lang))+' </span><small>'+esc(d.period)+'</small><div class="p-donut-content">'+graph(c,lang,'p-donut')+'<div class="p-donut-legend">'+d.rows.slice(0,4).map(([name,v],i)=>'<span><i style="--swatch:'+C[i]+'"></i>'+esc(name)+'<b>'+number(v/total*100,lang)+'%</b></span>').join('')+'</div></div></button>';
}
const sideVisual={hazards:'eq-felt','weather-data':'flood-loss',data:'trend','prepare-data':'home-stock','shelter-data':'schools-facilities',info:'language',parks:'bench',town:'retention',mission:'mission-layout',library:'library-prepare'};
function iconArt(type,lang){
 // Vector motifs are drawn by the same canvas engine, not static pictures.
 return '<canvas class="p-art" data-art="'+esc(type)+'" aria-hidden="true"></canvas>';
}
function sideVisualMarkup(s,exhibits,lang){
 const c=get(sideVisual[s.id],exhibits);
 if(s.id==='mitigation')return '<button class="p-side-visual p-photo-visual" data-card="mit-shaft-photo"><small>'+t(lang,'実物写真・出典を見る','Photograph · credit')+'</small></button>';
 if(c&&chartData(c,lang)&&['hazards','weather-data','data'].includes(s.id))return '<button class="p-side-visual" data-sector-list="'+s.id+'" aria-label="'+esc(label(s,lang))+'">'+graph(c,lang,'p-side-chart')+'</button>';
 return '<button class="p-side-visual p-photo-visual" data-sector-list="'+s.id+'" aria-label="'+esc(label(s,lang))+'"><small>'+t(lang,'学習用イメージ','Illustration')+'</small></button>';
}
function sidePanel(s,i,exhibits,lang){
 const items=(s.id==='library'?[0,13,34,48].map(i=>records[i].id):[...s.ids.filter(id=>id.startsWith('v4_')).slice(0,2),...s.ids.filter(id=>!id.startsWith('v4_'))]).slice(0,3).map(id=>get(id,exhibits)).filter(Boolean);
 return '<div class="p-side-inner"><button class="p-side-title" data-sector="'+i+'" aria-label="'+esc(label(s,lang)+' '+t(lang,'へ移動','Go to'))+'"><span aria-hidden="true">'+sectorIcon(i)+'</span><b>'+esc(label(s,lang))+'</b></button><p>'+esc(P(descriptors[s.id],lang))+'</p>'+sideVisualMarkup(s,exhibits,lang)+'<div class="p-side-links">'+items.map(c=>'<button data-card="'+esc(c.id)+'">'+esc(P(c.title,lang))+'</button>').join('')+'</div><button class="p-side-all" data-sector-list="'+s.id+'">'+t(lang,'展示室へ','Explore gallery')+' </button></div>';
}
function hub(s,exhibits,lang,page,counts){
 if(s.id==='mitigation')return mitigationRoom(exhibits,lang);
 const isData=s.id==='data',isHaz=s.id==='hazards';
 const stats=s.ids.map(id=>get(id,exhibits)).filter(c=>c?.chart);
 const entries=(s.id==='library'?[0,13,30,34,44,48].map(i=>records[i].id):s.ids).map(id=>get(id,exhibits)).filter(Boolean);
 const titles=isData?[t(lang,'日本の','Japan’s'),t(lang,'災害データアトラス','Disaster Data Atlas')]:[label(s,lang),null];
 const map=isData||isHaz||s.id==='weather-data';
 let left,right,center;
 if(isData||isHaz){
  left=metric(get('eq-felt'),lang,t(lang,'地震発生回数（震度1以上）','Felt earthquakes (intensity 1+)'))+metric(get('fire-total'),lang,t(lang,'全国の火災発生件数','Fires nationwide'))+ringChart(get('fire-types'),lang);
  const rs=isData?['eq-felt','home-stock','trend']:['eq-felt','eq-strong','eq-m6'];
  right=rs.map(id=>graphButton(get(id),lang)).join('');
 }else if(stats.length){
  left=stats.slice(0,2).map(c=>metric(c,lang)).join('')+(stats[2]?graphButton(stats[2],lang):'');
  right=stats.slice(3,6).map(c=>graphButton(c,lang)).join('');
  if(!right)right=stats.slice(0,3).map(c=>graphButton(c,lang)).join('');
 }else{
  left=entries.slice(0,3).map(c=>'<button class="p-exhibit-row" data-card="'+esc(c.id)+'"><b>'+esc(P(c.title,lang))+'</b><small>'+esc(P(c.question,lang))+'</small></button>').join('');
  right=entries.slice(3,6).map(c=>'<button class="p-exhibit-row" data-card="'+esc(c.id)+'"><b>'+esc(P(c.title,lang))+'</b><small>'+esc(P(c.question,lang))+'</small></button>').join('')||'<button class="p-exhibit-row" data-sector-list="'+esc(s.id)+'">'+t(lang,'すべての展示を見る','See all exhibits')+'</button>';
 }
 const v4=entries.filter(c=>c.vol4);
 if(v4.length){const link=c=>'<button class="p-exhibit-row p-v4-link" data-card="'+esc(c.id)+'"><small>VOL.4</small><b>'+esc(P(c.title,lang))+'</b></button>';if(!stats.length&&!isData&&!isHaz){right=v4.slice(0,3).map(link).join('')+entries.filter(c=>!c.vol4).slice(3,4).map(c=>'<button class="p-exhibit-row" data-card="'+esc(c.id)+'"><b>'+esc(P(c.title,lang))+'</b></button>').join('')}else{right=right.replace(/<button(?:(?!<button)[\s\S])*?<\/button>$/,'')+link(v4[0])}}
 center='<div class="p-map-zone '+(map?'':'p-symbol-zone')+'">'+(map?'<canvas class="p-japan" data-japan aria-hidden="true"></canvas>':'<div class="p-hub-photo"><small>'+t(lang,'学習用イメージ','Illustration')+'</small></div>')+'<div class="p-map-copy"><h1>'+esc(titles[0])+(titles[1]?'<br>'+esc(titles[1]):'')+'</h1><p>'+esc(isData?t(lang,'地震・火災・気象・水害などの公表データから、日本の災害の実態と備えを学ぶ。','Explore published data on disasters and preparedness in Japan.'):P(descriptors[s.id],lang))+'</p></div><button class="p-all-exhibits" '+(isData?'data-stat-gallery':'data-sector-list="'+esc(s.id)+'"')+'>'+esc(isData?t(lang,'統計データを探索','Explore statistics'):t(lang,'この展示室の全データ','All in this gallery'))+' </button>'+(map?'<small class="p-map-note">'+t(lang,'地図：Natural Earth（概略・危険箇所の表示ではありません）','Map: Natural Earth (overview, not a hazard map)')+'</small>':'')+'</div>';
 const strip='<div class="p-hub-strip"><button data-browse-all><i>▧</i><div><strong>'+counts.exhibits+'</strong> '+t(lang,'展示','exhibits')+'<small>'+t(lang,'防災の学習コンテンツ','Learning exhibits')+'</small></div></button><button data-stat-gallery><i>▥</i><div><strong>'+counts.stats+'</strong> '+t(lang,'統計','data')+'<small>'+t(lang,'比較・分析できる資料','Compare & analyze')+'</small></div></button><button data-sector-list="library"><i>◎</i><div><strong>'+records.length+'</strong> '+t(lang,'資料','records')+'<small>'+t(lang,'災害資料集','Archive')+'</small></div></button></div>';
 return '<div class="p-hub"><div class="p-hub-content"><div class="p-hub-left">'+left+'</div>'+center+'<div class="p-hub-right">'+right+'</div></div>'+strip+'</div>';
}
function ellipsePoint(theta,r=1){return [50+50*r*Math.cos(theta),50+50*r*Math.sin(theta)]}
function polygonSlice(a,b){
 let points=[];for(let i=0;i<=10;i++)points.push(ellipsePoint(a+(b-a)*i/10,.99));for(let i=10;i>=0;i--)points.push(ellipsePoint(a+(b-a)*i/10,.43));
 return 'polygon('+points.map(([x,y])=>x.toFixed(2)+'% '+y.toFixed(2)+'%').join(',')+')';
}
function compass(sector,lang){
 return ROOM_SECTORS.map((s,i)=>'<button class="p-compass-segment" data-sector="'+i+'" aria-pressed="'+(i===sector)+'" aria-label="'+esc(label(s,lang))+'"><i>'+sectorIcon(i)+'</i><span>'+esc(label(s,lang))+'</span></button>').join('');
}
export function renderPanorama(room,{sector,page,exhibits,lang,direction=0}){
 const s=ROOM_SECTORS[sector],counts={exhibits:exhibits.length,stats:exhibits.filter(c=>c.group==='data').length};
 let panels='';
 for(const [slot,offset] of [[0,-2],[1,-1],[2,0],[3,1],[4,2],[5,3]]){
  const i=circle(sector+offset),ss=ROOM_SECTORS[i];
  panels+='<section class="p-plane '+(offset===0?'p-center':'p-side')+'" data-area="'+ss.id+'" data-slot="'+slot+'" aria-label="'+esc(label(ss,lang))+'">'+(offset===0?hub(ss,exhibits,lang,page,counts):sidePanel(ss,i,exhibits,lang))+'</section>';
 }
 room.querySelector('.p-panels').innerHTML=panels;
 room.querySelector('#compass').innerHTML=compass(sector,lang);
 
 const rail=room.querySelector('#compass'),active=rail.querySelector('[aria-pressed=true]');
 if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft=active.offsetLeft-(rail.clientWidth-active.offsetWidth)/2;
 room.querySelector('.p-sector-current').textContent=label(s,lang);
 room.querySelector('.p-mobile-sector').textContent=label(s,lang);
 room.querySelector('.p-mobile-list').innerHTML=s.id==='mitigation'?mitigationRoom(exhibits,lang):s.ids.map(id=>get(id,exhibits)).filter(Boolean).map(c=>'<button data-card="'+esc(c.id)+'"><b>'+esc(P(c.title,lang))+'</b></button>').join('');
 room.querySelector('.p-room-help').textContent=t(lang,'公表統計・基準日付き｜リアルタイム情報ではありません','Published statistics · dated snapshots, not live data');
 room.classList.toggle('p-overview',s.id==='data');
 room.dataset.lang=lang;
 room._pScene?.refresh(direction);
}
export const PANORAMA_STOPS=[0,.108,.214,.735,.818,.905,1];
export function geometry(w,h,yaw=0){
 const f=w*.41,cx=w*.475,cy=h*.46;const angle=x=>Math.atan((w*x-cx)/f);
 const edgeCos=Math.cos(angle(PANORAMA_STOPS[2])),top=(cy-h*.143)*edgeCos,bottom=(h*.777-cy)*edgeCos;
 const points=PANORAMA_STOPS.map(x=>{
  const a=angle(x)+yaw,depth=Math.max(.25,Math.cos(a));
  return {x:cx+f*Math.sin(a)/depth,top:cy-top/depth,bottom:cy+bottom/depth};
 });return {points,cx,cy};
}
export function planeMatrix(l,r){
 const width=Math.max(1,r.x-l.x),height=Math.max(1,(l.bottom-l.top+r.bottom-r.top)/2);
 const leftH=l.bottom-l.top,rightH=r.bottom-r.top,k=leftH/rightH,g=(k-1)/width;
 const m=[(r.x*k-l.x)/width,(r.top*k-l.top)/width,0,g,0,leftH/height,0,0,0,0,1,0,l.x,l.top,0,1];
 return {width,height,matrix:'matrix3d('+m.map(n=>n.toFixed(9)).join(',')+')'};
}
function resizeCanvas(canvas,w,h){
 const d=Math.min(window.devicePixelRatio||1,canvas.classList.contains('p-room-canvas')?1.5:2);
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 const g=canvas.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);return g;
}
function stroke(g,points,color,width=1,glow=0){
 g.save();g.strokeStyle=color;g.lineWidth=width;g.shadowColor=color;g.shadowBlur=glow;g.beginPath();points.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.restore();
}
function ellipse(g,x,y,rx,ry,color,width=1,glow=0,a=0,b=2*Math.PI){
 if(rx<=0||ry<=0)return;g.save();g.strokeStyle=color;g.lineWidth=width;g.shadowColor=color;g.shadowBlur=glow;g.beginPath();g.ellipse(x,y,rx,ry,0,a,b);g.stroke();g.restore();
}
function glow(g,x,y,r,color){const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'#0000');g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)}
const seed=i=>{const n=Math.sin(i*12.9898+79.234)*43758.5453;return n-Math.floor(n)};
function drawRoom(g,w,h,geo,time){
 const {points,cx}=geo;const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#030d1c');bg.addColorStop(.35,'#041426');bg.addColorStop(.73,'#021322');bg.addColorStop(1,'#020c19');g.fillStyle=bg;g.fillRect(0,0,w,h);
 // Dome: projected ellipses and a slowly moving star/data field.
 const domeY=-h*.23,rx=w*.64,ry=h*.34;
 for(let j=1;j<=9;j++)ellipse(g,cx,domeY,rx*j/9,ry*j/9,'#2187c150',j===9?2:.65,j===9?9:0);
 for(let j=0;j<45;j++){const a=j*Math.PI*2/45+time*.008;stroke(g,[[cx,domeY],[cx+rx*Math.cos(a),domeY+ry*Math.sin(a)]],'#277bad32',.7)}
 for(let j=0;j<220;j++){const a=seed(j+12)*2*Math.PI+time*.013,r=Math.sqrt(seed(j+351));const x=cx+rx*r*Math.cos(a),y=domeY+ry*r*Math.sin(a);if(y<0||y>h*.14)continue;g.fillStyle='rgba(94,211,255,'+(.2+.65*seed(j+99)*(0.7+0.3*Math.sin(time*1.2+j)))+')';g.fillRect(x,y,seed(j+15)>.85?2:1,1)}
 ellipse(g,cx,domeY,rx,ry,'#25bdff',2.4,18);ellipse(g,cx,domeY,rx*.85,ry*.86,'#47d5ff',1.3,10);
 for(let i=0;i<3;i++){const a=time*.15+i*2.09;ellipse(g,cx,domeY,rx,ry,'#c2f8ff',3,15,a,a+.22)}
 // Continuous cylindrical wall frames, with concentric inner trim.
 const top=points.map(p=>[p.x,p.top-4]),bottom=points.map(p=>[p.x,p.bottom+4]);
 stroke(g,top,'#0b568a',13,25);stroke(g,top,'#24c7ff',2.4,14);stroke(g,top.map(([x,y])=>[x,y-12]),'#12659d80',1,5);
 stroke(g,bottom,'#135582',14,35);stroke(g,bottom,'#34d6ff',2.4,19);stroke(g,bottom.map(([x,y])=>[x,y+9]),'#469bcc9c',1.1,8);
 // The glossy floor recedes beneath the panels and contains concentric rotating rings.
 const fy=h*.843;const floorGradient=g.createRadialGradient(cx,fy,0,cx,fy,w*.55);floorGradient.addColorStop(0,'#07305755');floorGradient.addColorStop(.58,'#066ca733');floorGradient.addColorStop(1,'#04142500');g.fillStyle=floorGradient;g.fillRect(0,h*.71,w,h*.29);
 for(let i=0;i<48;i++){const a=i*Math.PI*2/48;const inner=.16,outer=1.25;stroke(g,[[cx+w*.49*inner*Math.cos(a),fy+h*.20*inner*Math.sin(a)],[cx+w*.49*outer*Math.cos(a),fy+h*.20*outer*Math.sin(a)]],'#246b9d36',.8)}
 for(let i=1;i<=6;i++)ellipse(g,cx,fy,w*.46*i/6,h*.163*i/6,'#218abe59',.8);
 ellipse(g,cx,fy,w*.345,h*.113,'#28bfff',2.4,15);ellipse(g,cx,fy,w*.44,h*.15,'#3c9cd286',1.4,9);
 for(let j=0;j<100;j++){const a=j*Math.PI*2/100+time*.025;const r=j%5===0?.422:.432;stroke(g,[[cx+w*r*Math.cos(a),fy+h*.142*Math.sin(a)],[cx+w*.44*Math.cos(a),fy+h*.15*Math.sin(a)]],j%5===0?'#68ccffb0':'#2e83b577',j%5===0?1.4:.7)}
 for(let i=0;i<4;i++){const a=time*.18+i*Math.PI/2;ellipse(g,cx,fy,w*.345,h*.113,'#b5f6ff',3,13,a,a+.16)}
 // Vertical reflection from monitor divisions, fading continuously on the floor.
 points.forEach((p,i)=>{const y=p.bottom+8,spread=w*.017;const grad=g.createLinearGradient(0,y,0,h);grad.addColorStop(0,'#3bd8ff34');grad.addColorStop(.6,'#0a6faa10');grad.addColorStop(1,'#03102200');g.fillStyle=grad;g.beginPath();g.moveTo(p.x-2,y);g.lineTo(p.x+2,y);g.lineTo(p.x+spread,h);g.lineTo(p.x-spread,h);g.closePath();g.fill()});
 for(let j=0;j<6;j++){const p=points[j],q=points[j+1],u=(time*.13+j*.168)%1;const x=p.x+(q.x-p.x)*u,y=p.top+(q.top-p.top)*u-4;glow(g,x,y,18,'#64ddff92')}
}
function formatAxis(v,lang){if(v>=1e6)return (v/1e6).toFixed(1).replace(/\.0$/,'')+'M';if(v>=1000)return (v/1000).toFixed(1).replace(/\.0$/,'')+'k';return number(Math.round(v*10)/10,lang)}
function drawChart(canvas,c,lang){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(w<2||h<2)return;
 const g=resizeCanvas(canvas,w,h),d=chartData(c,lang);if(!d)return;
 const rows=d.rows;
 if(d.type==='donut'){
  const total=rows.reduce((a,r)=>a+r[1],0),r=Math.min(w,h)*.37;let a=-Math.PI/2;
  for(const [i,row] of rows.entries()){const b=a+2*Math.PI*row[1]/total;g.beginPath();g.arc(w/2,h/2,r,a,b);g.strokeStyle=C[i%C.length];g.lineWidth=r*.48;g.stroke();a=b}
  return;
 }
 if(d.type==='bar'){
  const shown=rows.slice(0,5),max=d.max??Math.max(...rows.map(r=>r[1]));const fs=Math.min(12,Math.max(8,h/(shown.length*1.7))),barH=h/shown.length;
  g.font='600 '+fs+'px system-ui';g.textBaseline='middle';
  shown.forEach(([name,v],i)=>{const label=String(name),x=w*.52,bw=w*.28;
   g.fillStyle='#d4efff';
   const lines=g.measureText(label).width>x-5&&barH>=fs*2.3?[label.slice(0,Math.ceil(label.length/2)),label.slice(Math.ceil(label.length/2))]:[label];
   lines.forEach((line,j)=>g.fillText(line,0,(i+.5)*barH+(j-(lines.length-1)/2)*fs*1.1,x-4));
   g.fillStyle='#0b2b43';g.fillRect(x,i*barH+barH*.18,bw,barH*.63);const grad=g.createLinearGradient(x,0,x+bw,0);grad.addColorStop(0,'#138dc2');grad.addColorStop(1,'#ffcf68');g.fillStyle=grad;g.fillRect(x,i*barH+barH*.18,bw*v/max,barH*.63);g.fillStyle='#fff0b9';g.textAlign='right';g.fillText(formatAxis(v,lang),w-1,(i+.5)*barH,w*.19);g.textAlign='left'});
  return;
 }
 const left=Math.min(33,w*.18),right=8,top=6,bottom=h-15,max=d.max??Math.max(...rows.map(r=>r[1]))*1.12;
 const xx=i=>left+(w-left-right)*i/Math.max(1,rows.length-1),yy=v=>bottom-(bottom-top)*v/max;
 g.font='9px system-ui';g.textAlign='right';g.textBaseline='middle';
 for(let i=0;i<=4;i++){const v=max*i/4,y=yy(v);stroke(g,[[left,y],[w-right,y]],'#1a52733f',.8);g.fillStyle='#8fbed7';g.fillText(formatAxis(v,lang),left-3,y)}
 const grad=g.createLinearGradient(0,top,0,bottom);grad.addColorStop(0,'#14bfff88');grad.addColorStop(1,'#0aa6ee04');
 g.beginPath();g.moveTo(xx(0),bottom);rows.forEach((r,i)=>g.lineTo(xx(i),yy(r[1])));g.lineTo(xx(rows.length-1),bottom);g.closePath();g.fillStyle=grad;g.fill();
 stroke(g,rows.map((r,i)=>[xx(i),yy(r[1])]),'#28dbff',1.8,4);
 rows.forEach((r,i)=>{g.beginPath();g.arc(xx(i),yy(r[1]),2.7,0,Math.PI*2);g.fillStyle='#041c31';g.fill();g.strokeStyle='#75f1ff';g.lineWidth=1.2;g.stroke();if((rows.length<=5&&w-left-right>rows.length*35)||i===0||i===rows.length-1){g.fillStyle='#9ccce0';g.textAlign=i===0?'left':i===rows.length-1?'right':'center';g.fillText(String(r[0]).slice(0,6),xx(i),h-5)}});
}
function drawJapan(canvas,mini=false){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(w<2||h<2)return;const g=resizeCanvas(canvas,w,h);
 const scale=Math.min(w/(27*.76),h/23)*.90,px=lon=>(lon-122)*scale*.76,py=lat=>(45.9-lat)*scale;
 const mapW=24*scale*.76,mapH=22*scale;const offX=(w-mapW)/2,offY=(h-mapH)/2;
 if(!mini){
 const zone=canvas.parentElement;
 zone.querySelectorAll('.pin').forEach(el=>el.remove());
 for(const [lon,lat,index] of [[142,42.8,8],[141,38.3,6],[139.7,35.7,0],[136.9,35.1,15],[135,34.7,4],[130.7,32.8,7],[136.9,37.3,9]]){
 const r=records[index],pin=document.createElement('button');
 pin.className='pin';pin.dataset.card=r.id;pin.title=r.title[0];pin.setAttribute('aria-label',pin.title);
 pin.style.left=canvas.offsetLeft+offX+px(lon)+'px';pin.style.top=canvas.offsetTop+offY+py(lat)+'px';
 zone.append(pin)
 }}
 g.save();g.translate(offX,offY);
 if(!mini){
  for(let lon=124;lon<=146;lon+=2)stroke(g,[[px(lon),py(24)],[px(lon),py(46)]],'#45b2da19',.6);
  for(let lat=24;lat<=46;lat+=2)stroke(g,[[px(122),py(lat)],[px(147),py(lat)]],'#45b2da19',.6);
 }
 const path=new Path2D();for(const ring of JAPAN_RINGS){ring.forEach(([lon,lat],i)=>i?path.lineTo(px(lon),py(lat)):path.moveTo(px(lon),py(lat)));path.closePath()}
 const fill=g.createLinearGradient(0,0,mapW,mapH);fill.addColorStop(0,'#007bae');fill.addColorStop(.35,'#0b577b');fill.addColorStop(1,'#1b9aaf');g.fillStyle=fill;g.shadowColor='#23e4ff';g.shadowBlur=mini?3:12;g.fill(path);g.shadowBlur=0;
 if(!mini){g.save();g.clip(path);for(let i=0;i<1100;i++){const x=seed(i+21)*mapW,y=seed(i+189)*mapH;g.fillStyle=seed(i+73)>.95?'#ffdf7868':'#43e8ed44';g.fillRect(x,y,1.1,1.1)}for(let i=0;i<11;i++){const y=i*mapH/10;stroke(g,[[0,y],[mapW,y]],'#78faff28',.7)}g.restore()}
 g.strokeStyle='#64f4ec';g.lineWidth=mini?.65:1.2;g.shadowColor='#1ee8f5';g.shadowBlur=mini?0:4;g.stroke(path);g.restore();
}
// Clean geometric topic illustrations. They are pictorial symbols, not fabricated hazard maps.
function drawArt(canvas,kind){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(w<2||h<2)return;const g=resizeCanvas(canvas,w,h);
 const u=Math.min(w,h),cx=w/2,cy=h/2;g.save();g.translate(cx,cy);g.scale(u/100,u/100);g.lineJoin='round';g.lineCap='round';
 const col='#36d2ff',amber='#ffcf70';
 const line=(p,c=col,l=2)=>stroke(g,p,c,l,1.5);
 const rect=(x,y,ww,hh,c='#0c4a72',s=col)=>{g.fillStyle=c;g.strokeStyle=s;g.lineWidth=1.3;g.fillRect(x,y,ww,hh);g.strokeRect(x,y,ww,hh)};
 const circ=(x,y,r,c='#0d4770',s=col)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill();g.strokeStyle=s;g.lineWidth=1.3;g.stroke()};
 const grad=g.createRadialGradient(0,0,5,0,0,53);grad.addColorStop(0,'#0b79bc33');grad.addColorStop(1,'#00142d00');g.fillStyle=grad;g.fillRect(-55,-55,110,110);
 if(kind==='hazards'){line([[-46,9],[-31,9],[-25,-10],[-18,21],[-11,-29],[-4,25],[3,-3],[10,10],[21,10],[26,-15],[31,12],[46,12]],amber,2.6);for(let i=-40;i<41;i+=5)rect(i,36-seed(i+10)*18,2,seed(i+10)*18,'#c99d4d80',amber)}
 else if(kind==='weather-data'){for(let j=0;j<6;j++){const arr=[];for(let i=0;i<120;i++){const a=i*.06+j*.31,r=4+i*.31;arr.push([r*Math.cos(a),r*.75*Math.sin(a)])}line(arr,j%2===0?col:'#53b1fc80',1.1)}circ(0,0,8,'#facf6233',amber)}
 else if(kind==='prepare-data'){rect(-34,-6,16,43,'#0f698a',col);rect(-31,-16,10,10,'#2197b4',col);rect(22,9,14,28,'#17618a',col);rect(24,0,10,9,'#3186a2',col);g.fillStyle='#bd7a20';g.strokeStyle=amber;g.lineWidth=1.7;g.beginPath();g.roundRect(-15,-33,34,68,9);g.fill();g.stroke();rect(-10,5,24,23,'#cd912d',amber);line([[-8,-34],[-8,-43],[10,-43],[10,-34]],amber,2);rect(-2,11,8,10,'#b84545','#ffd4b0');line([[2,12],[2,20]],'#fff',1.8);line([[-1,16],[5,16]],'#fff',1.8)}
 else if(kind==='shelter-data'){line([[-46,-11],[0,-42],[46,-11]],col,3);rect(-40,-11,80,49);for(let i=0;i<5;i++)rect(-34+i*14,0,9,13,'#1c84ad');rect(-8,18,16,20,'#154161');line([[-48,39],[48,39]],col);rect(20,18,12,12,'#12507d')}
 else if(kind==='info'){circ(0,-11,31,'#0d456c');ellipse(g,0,-11,15,31,'#5bdfff',1);ellipse(g,0,-11,31,12,'#5bdfff',1);line([[-31,-11],[31,-11]],'#5bdfff');for(let i=0;i<3;i++){const x=-24+i*24;circ(x,19,7,'#13394b');g.fillStyle='#1a6384';g.beginPath();g.roundRect(x-10,27,20,18,5);g.fill();g.strokeStyle=col;g.stroke()}}
 else if(kind==='parks'){for(const [x,y] of [[-29,-14],[26,-8]]){circ(x,y,17,'#124d58','#4fdfbc');line([[x,y+17],[x,35]],'#53dcc1',2)}line([[-29,35],[29,35]],col);rect(-11,12,22,5,'#a08138',amber);line([[-9,17],[-9,31]],amber);line([[9,17],[9,31]],amber)}
 else if(kind==='town'){for(let i=0;i<5;i++){const x=-43+i*18,hh=24+25*seed(i+1);rect(x,35-hh,13,hh);for(let j=0;j<3;j++)rect(x+3,35-hh+5+j*8,6,4,'#194f68','#53b5d0')}line([[-48,37],[48,37]],amber,2)}
 else if(kind==='mission'){for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2,x=31*Math.cos(a),y=31*Math.sin(a);line([[0,0],[x,y]],col);circ(x,y,8,'#125b78')}circ(0,0,12,'#aa782b',amber);line([[0,-7],[0,7]],'#fff',2);line([[-7,0],[7,0]],'#fff',2)}
 else {for(let i=0;i<3;i++)rect(-34+i*14,-23+i*6,40,55,'#0e3b59');line([[-8,-5],[25,-5]],amber);line([[-8,5],[25,5]],col);line([[-8,15],[20,15]],col)}
 g.restore();
}
export class PanoramaScene{
 constructor(room,exhibits,lang,enabled=true){
  this.room=room;this.exhibits=exhibits;this.lang=lang;this.enabled=enabled;this.frame=0;this.yaw=0;this.start=0;this.direction=0;
  this.canvas=room.querySelector('.p-room-canvas');this.space=room.querySelector('#roomSpace');this.resize=new ResizeObserver(()=>this.refresh(0));this.resize.observe(this.space);
  this.reduced=window.matchMedia('(prefers-reduced-motion: reduce)');this.refresh(0);this.loop=now=>{if(!this.room.isConnected)return;this.frame=requestAnimationFrame(this.loop);if(this.space.clientWidth<=600||document.hidden||!this.enabled||this.reduced.matches){return}if(now-(this.last||0)<33)return;this.last=now;this.animate(now)};this.frame=requestAnimationFrame(this.loop);
 }
 destroy(){cancelAnimationFrame(this.frame);this.resize.disconnect()}
 setMotion(enabled){this.enabled=enabled;this.room.classList.toggle('p-no-motion',!enabled);this.layout(0);this.paint(0)}
 refresh(direction=0){this.direction=direction;this.start=performance.now();this.layout(direction&&this.enabled&&!this.reduced?.matches?Math.sign(direction)*.21:0);this.paint(0);this.paintContent()}
 layout(yaw){
  const w=this.space.clientWidth,h=this.space.clientHeight;if(!w||!h)return;
  this.geo=geometry(w,h,yaw);const planes=this.room.querySelectorAll('.p-plane');
  planes.forEach((el,i)=>{const p=planeMatrix(this.geo.points[i],this.geo.points[i+1]);el.style.width=p.width+'px';el.style.height=p.height+'px';el.style.transform=p.matrix});
 }
 paint(time){const w=this.space.clientWidth,h=this.space.clientHeight;if(!w||!h||!this.geo)return;const g=resizeCanvas(this.canvas,w,h);drawRoom(g,w,h,this.geo,time)}
 paintContent(){this.room.querySelectorAll('[data-graph]').forEach(c=>{const data=get(c.dataset.graph,this.exhibits);if(data)drawChart(c,data,this.lang)});this.room.querySelectorAll('[data-art]').forEach(c=>drawArt(c,c.dataset.art));this.room.querySelectorAll('[data-japan]').forEach(c=>drawJapan(c,c.closest('.p-compass-core')!==null))}
 animate(now){if(!this.geo)return;
  const duration=this.room.classList.contains('p-rotating')?260:420;const progress=Math.min(1,(now-this.start)/duration),yaw=this.direction?(1-progress)**2*Math.sign(this.direction)*.21:0;
  if(this.direction){this.layout(yaw);if(progress===1){this.direction=0;this.paintContent()}}
  this.paint(now/1000);
 }
}

function sectorIcon(i){
 const paths=['M1 12H6L9 3L13 21L16 9L18 12H23','M6 15A5 5 0 0 1 6 5A7 7 0 0 1 19 8A4 4 0 0 1 19 16M8 14L6 20M14 14L12 20M20 14L18 20','M3 3V21H22M7 16V12M13 16V5M19 16V9','M2 11L12 2L22 11M5 9V21H19V9M10 21V14H14V21','M2 9L12 3L22 9L12 15ZM6 12V18Q12 22 18 18V12M22 9V17','M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12M2 12H22M12 2Q3 12 12 22Q21 12 12 2','M12 2L4 12H7L2 18H22L17 12H20ZM12 18V22','M3 21V8H10V21M10 21V3H21V21ZM14 8H17M14 13H17','M9 3H15V9H21V15H15V21H9V15H3V9H9Z','M2 4Q8 3 12 6Q16 3 22 4V19Q16 18 12 21Q8 18 2 19ZM12 6V21'];
 return '<svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i===8?9:i===9?8:i]+'"/></svg>'
}
