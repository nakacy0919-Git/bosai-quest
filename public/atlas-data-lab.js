import {JAPAN_RINGS} from './atlas-japan.js';
import {records} from './atlas-archive.js';
import {LAB_DATA,LAB_MODES,selectMode,selectMetric,clampIndex,comparisonValues,SIM_LIMITS,updateSimulation,simulationTotals} from './atlas-lab-model.js?v=interactive1';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p=(lon,lat)=>[35+(lon-122)*19,18+(46-lat)*25];
const mapPath=JAPAN_RINGS.map(r=>r.map(([lon,lat],i)=> (i?'L':'M')+p(lon,lat).map(v=>v.toFixed(1)).join(' ')).join(' ')+'Z').join(' ');
const quakePoints=[[142,42.8,8],[141,38.3,6],[139.7,35.7,0],[135,34.7,4],[130.7,32.8,7],[136.9,37.3,9]];
const regionPoints=[[139.69,35.69],[135.5,34.69],[136.91,35.18],[139.64,35.45],[139.65,35.86],[138.38,34.98]];
const alarmPoints={'福井':[136.22,36.06],'宮城':[140.87,38.27],'神奈川':[139.64,35.45],'東京':[139.69,35.69],'愛知':[136.91,35.18],'静岡':[138.38,34.98],'山梨':[138.57,35.66]};
// Responsive position: SVG viewBox and untransformed CSS positions share the same coordinate space.
const MAP_W=540,MAP_H=580;
const path=mapPath;
const fmt=(n,lang)=>Number(n).toLocaleString(lang==='ja'?'ja-JP':'en-US',{maximumFractionDigits:2});
const signed=(n,lang)=>(n>0?'+':'')+fmt(n,lang);
const pct=(i,min,max)=>max===min?0:(i-min)/(max-min)*100;
const valueLabel=(n,u,lang)=>fmt(n,lang)+(u==='%'?'%':' '+u);
export class AtlasDataLab{
 constructor(el,state,lang,{onRoom,onBrowse,motion=true}={}){
  this.el=el;this.state=state;this.lang=lang;this.onRoom=onRoom;this.onBrowse=onBrowse;this.motion=motion;this.preferReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.click=e=>this.onClick(e);this.input=e=>this.onInput(e);el.addEventListener('click',this.click);el.addEventListener('input',this.input);this.render();
 }
 destroy(){this.el.removeEventListener('click',this.click);this.el.removeEventListener('input',this.input);this.animation?.cancel?.()}
 t(ja,en){return this.lang==='ja'?ja:en}
 L(pair){return pair?.[this.lang==='ja'?0:1]??''}
 n(n){return fmt(n,this.lang)}
 current(){return LAB_DATA[this.state.metric]}
 mode(){return LAB_MODES.find(m=>m.id===this.state.mode)}
 setMotion(m){this.motion=m;this.el.classList.toggle('lab-no-motion',!m||this.preferReduced)}
 onClick(e){
  const b=e.target.closest('button');if(!b||!this.el.contains(b))return;
  if(b.dataset.labMode){selectMode(this.state,b.dataset.labMode);this.render();this.el.querySelector('[data-lab-mode="'+this.state.mode+'"]')?.focus({preventScroll:true})}
  else if(b.dataset.labMetric){selectMetric(this.state,b.dataset.labMetric);this.render();this.el.querySelector('.lab-metric-list [data-lab-metric="'+this.state.metric+'"]')?.focus({preventScroll:true})}
  else if(b.dataset.labRow!==undefined){this.state.selection=clampIndex(this.current(),b.dataset.labRow);this.refresh()}
  else if(b.dataset.labRoom)this.onRoom?.(b.dataset.labRoom)
  else if(b.hasAttribute('data-lab-browse'))this.onBrowse?.()
 }
 onInput(e){
  const role=e.target.dataset.labRange;if(role){this.state[role]=clampIndex(this.current(),e.target.value);this.refresh()}
  const sim=e.target.dataset.labSim;if(sim){updateSimulation(this.state,sim,e.target.value);this.refreshSimulation()}
 }
 title(s){return '<h2 class="lab-panel-title"><i aria-hidden="true"></i>'+escape(s)+'</h2>'}
 panel(cls,content){return '<section class="lab-panel '+cls+'">'+content+'</section>'}
 render(){
  const s=this.state,mode=this.mode(),simulation=mode.id==='simulation';
  this.el.classList.toggle('lab-no-motion',!this.motion||this.preferReduced);
  this.el.innerHTML='<div class="lab-stage"><div class="lab-ceiling" aria-hidden="true"></div><div class="lab-floor" aria-hidden="true"></div><header class="lab-heading"><h1>'+this.t('災害データを動かして学ぶ','Explore disaster data')+'</h1><nav class="lab-mode-tabs" aria-label="'+this.t('学習テーマ','Learning themes')+'">'+LAB_MODES.map(m=>'<button data-lab-mode="'+m.id+'" aria-pressed="'+(m.id===mode.id)+'"><i aria-hidden="true">'+m.icon+'</i>'+escape(this.L(m.name))+'</button>').join('')+'</nav></header>'+
   (simulation?this.simulationMarkup():this.dashboardMarkup())+
   '<nav class="lab-dock" aria-label="'+this.t('360度展示エリア','360-degree gallery areas')+'">'+[['hazards','⌁','地震・火災','Quake & fire'],['weather-data','☂','気象・水害','Weather'],['data','▥','統計データ','Data lab'],['prepare-data','⌂','家庭の備え','Preparedness'],['shelter-data','▦','学校・避難所','Shelters'],['info','◎','多文化共生','Inclusion'],['parks','◇','防災公園','Parks'],['town','▤','まちの防災','Resilient town'],['library','▧','災害資料集','Archive'],['mitigation','◈','減災の取り組み','Risk reduction']].map(([id,icon,ja,en])=>'<button '+(id==='data'?'aria-current="page" data-lab-mode="'+mode.id+'"':'data-lab-room="'+id+'"')+'><i aria-hidden="true">'+icon+'</i><span>'+this.t(ja,en)+'</span></button>').join('')+'</nav>'+
   '<div class="lab-foot"><span>'+this.t('学習用・公表資料の時点値（リアルタイムではありません）','Learning use · published snapshots, not live data')+'</span><span>'+this.t('実際の災害時は自治体等の最新情報に従ってください。','In an emergency, follow current official guidance.')+'</span></div></div>';
  if(simulation)this.refreshSimulation();else this.refresh();
 }
 range(role,label,cls=''){
  const d=this.current(),index=clampIndex(d,this.state[role]),max=d.rows.length-1;
  return '<label class="lab-range '+cls+'"><span>'+escape(label)+' <output data-lab-output="'+role+'"></output></span><input type="range" data-lab-range="'+role+'" min="0" max="'+max+'" step="1" value="'+index+'" aria-label="'+escape(label)+'"><div class="lab-range-ticks" aria-hidden="true">'+d.rows.map((r,i)=>'<span title="'+escape(this.L(r))+'">'+escape(d.kind==='time'?this.L(r):String(i+1))+'</span>').join('')+'</div></label>';
 }
 dashboardMarkup(){
  const d=this.current(),m=this.mode(),time=d.kind==='time',unit=this.L(d.unit),title=this.L(d.title);
  const dial='<div class="lab-dial" role="group" aria-label="'+this.t('指標ダイヤル','Metric dial')+'"><div class="lab-dial-ring" style="--angle:'+(m.metrics.indexOf(d.id)*360/m.metrics.length-90)+'deg"></div><div class="lab-dial-center"><small>'+this.t('指標','METRIC')+'</small><strong>'+String(m.metrics.indexOf(d.id)+1).padStart(2,'0')+'</strong><span>/ '+m.metrics.length+'</span></div>'+m.metrics.map((id,i)=>{const a=(i/m.metrics.length)*Math.PI*2-Math.PI/2;return '<button data-lab-metric="'+id+'" aria-pressed="'+(d.id===id)+'" aria-label="'+escape(this.L(LAB_DATA[id].title))+'" style="--dx:'+Math.cos(a)*38+'%;--dy:'+Math.sin(a)*38+'%">'+(i+1)+'</button>'}).join('')+'</div>';
  const sources='<div class="lab-source"><span>'+this.t('基準日','Period')+'：'+escape(this.L(d.period))+'</span><button data-card="'+escape(d.id)+'">'+this.t('出典・詳細','Source & detail')+' ↗</button></div>';
  const left=this.panel('lab-trend',this.title(title)+'<div class="lab-chart-meta"><span>'+escape(this.L(d.period))+'</span><b>'+escape(unit)+'</b></div><div class="lab-graph" data-lab-graph></div>'+sources)+
   this.panel('lab-controls',this.title(this.t('表示データを選ぶ','Choose a metric'))+'<div class="lab-dial-layout">'+dial+'<div class="lab-metric-list">'+m.metrics.map((id,i)=>'<button data-lab-metric="'+id+'" aria-pressed="'+(id===d.id)+'"><i>'+String(i+1).padStart(2,'0')+'</i><span>'+escape(this.L(LAB_DATA[id].title))+'</span></button>').join('')+'</div></div>');
  const center=this.panel('lab-map',this.title(this.t('日本の防災データ','Disaster data across Japan'))+'<div class="lab-map-sub">'+this.t('概略地図｜地域値がある資料のみ地点表示','Schematic map · location values only where available')+'</div><div class="lab-map-display"><div class="lab-map-figure">'+this.mapMarkup()+'</div><div class="lab-map-readout"><span data-lab-current-label></span><strong data-lab-current-value></strong><small data-lab-unit></small><div class="lab-map-meter"><i data-lab-meter></i></div><p data-lab-current-note></p></div><div class="lab-map-caption" data-lab-map-caption></div></div>')+
   this.panel('lab-timeline',this.title(time?this.t('年・時点を動かす','Move through time'):this.t('項目を動かす','Explore categories'))+this.range('selection',time?this.t('現在の時点','Selected period'):this.t('現在の項目','Selected category'))); 
  const right=this.panel('lab-breakdown',this.title(d.id==='prefecture'?this.t('都道府県別の比較','Compare prefectures'):time?this.t('各時点の比較','Compare periods'):this.t('項目別の比較','Compare categories'))+'<div class="lab-bar-list" data-lab-bars></div>')+
    this.panel('lab-compare',this.title(time?this.t('2つの時点を比較','Compare two periods'):this.t('2つの項目を比較','Compare two categories'))+this.range('comparison',this.t('比較元 A','Reference A'),'lab-range-compare')+'<div class="lab-compare-graphic"><div class="lab-compare-row"><span data-lab-a-label></span><div><i data-lab-a-bar></i></div><strong data-lab-a-value></strong></div><div class="lab-compare-row selected"><span data-lab-b-label></span><div><i data-lab-b-bar></i></div><strong data-lab-b-value></strong></div><div class="lab-difference"><span>'+this.t('B − A','B − A')+'</span><strong data-lab-difference></strong><small data-lab-ratio></small></div></div>');
  return '<div class="lab-grid"><div class="lab-wing lab-wing-left">'+left+'</div><div class="lab-core">'+center+'</div><div class="lab-wing lab-wing-right">'+right+'</div></div>';
 }
 mapMarkup(){
  // Natural Earth coastline used by the original Atlas. Never display simulated earthquake density.
  let markers='';
  if(this.state.metric==='prefecture')markers=regionPoints.map(([lon,lat],i)=>this.marker(lon,lat,'data-lab-row="'+i+'"',this.L(this.current().rows[i]),i)).join('');
  else if(this.state.metric==='alarm-regions')markers=this.current().rows.map((r,i)=>alarmPoints[r[0]]?this.marker(...alarmPoints[r[0]],'data-lab-row="'+i+'"',this.L(r),i):'').join('');
  else if(this.state.mode==='quake')markers=quakePoints.map(([lon,lat,index])=>this.marker(lon,lat,'data-card="'+records[index].id+'"',this.L(records[index].title),null)).join('');
  return '<svg class="lab-japan" viewBox="0 0 '+MAP_W+' '+MAP_H+'" aria-hidden="true"><defs><linearGradient id="lab-coast" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#076085"/><stop offset=".55" stop-color="#0b3760"/><stop offset="1" stop-color="#18a6c0"/></linearGradient><filter id="lab-map-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter><pattern id="lab-map-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="#45bffc" stroke-opacity=".12" stroke-width="1"/></pattern></defs><rect width="540" height="580" fill="url(#lab-map-grid)"/><path d="'+path+'" fill="#15abed" filter="url(#lab-map-glow)" opacity=".5"/><path d="'+path+'" fill="url(#lab-coast)" stroke="#5be9ff" stroke-width="1.5" stroke-linejoin="round"/><path d="'+path+'" fill="none" stroke="#b2f8ff" stroke-width=".35"/></svg>'+markers;
 }
 marker(lon,lat,attr,label,index){const [x,y]=p(lon,lat);return '<button class="lab-pin" '+attr+' '+(index!==null?'data-lab-pin="'+index+'"':'')+' style="left:'+(x/MAP_W*100)+'%;top:'+(y/MAP_H*100)+'%" title="'+escape(label)+'" aria-label="'+escape(label)+'"><i></i></button>'}
 graphMarkup(d,index){
  const rows=d.rows,w=360,h=200,left=45,right=17,top=12,bottom=32,areaW=w-left-right,areaH=h-top-bottom;
  const max=d.unit[0]==='%'?100:Math.max(1,...rows.map(r=>r[2]))*1.08;
  const yy=v=>top+(1-v/max)*areaH,xx=i=>left+(d.kind==='time'?i/Math.max(1,rows.length-1):(i+.5)/rows.length)*areaW;
  const short=n=>n>=1e6?this.n(n/1e6)+'M':n>=1000?this.n(n/1000)+'k':this.n(n);
  const grid=Array.from({length:5},(_,i)=>{const v=max*i/4,y=yy(v);return '<line x1="'+left+'" y1="'+y+'" x2="'+(w-right)+'" y2="'+y+'" stroke="#215571" stroke-width=".7"/><text x="'+(left-6)+'" y="'+(y+3)+'" text-anchor="end">'+short(v)+'</text>'}).join('');
  let chart='';
  if(d.kind==='time'){const line=rows.map((r,i)=>xx(i)+','+yy(r[2])).join(' ');chart='<defs><linearGradient id="lab-fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#21d5ff" stop-opacity=".45"/><stop offset="1" stop-color="#21d5ff" stop-opacity=".02"/></linearGradient></defs><polygon fill="url(#lab-fill)" points="'+left+','+yy(0)+' '+line+' '+xx(rows.length-1)+','+yy(0)+'"/><polyline points="'+line+'" stroke="#51dbff" stroke-width="2.5" fill="none"/>'+rows.map((r,i)=>'<circle cx="'+xx(i)+'" cy="'+yy(r[2])+'" r="3" fill="#6feeff" stroke="#061b2a" stroke-width="1"/>').join('')+'<circle class="lab-selected-point" cx="0" cy="0" r="5" fill="#ffd36a" stroke="#fff0ac" stroke-width="1.5" style="transform:translate('+xx(index)+'px,'+yy(rows[index][2])+'px)"/>';}
  else {const bw=Math.min(30,areaW/rows.length*.64);chart=rows.map((r,i)=>'<rect x="'+(xx(i)-bw/2)+'" y="'+yy(r[2])+'" width="'+bw+'" height="'+Math.max(0,yy(0)-yy(r[2]))+'" rx="2" class="lab-graph-bar'+(i===index?' selected':'')+'" data-lab-chart-index="'+i+'"/>').join('');}
  const labels=rows.map((r,i)=>(rows.length>7&&i%2!==0&&i!==rows.length-1)?'':'<text x="'+xx(i)+'" y="'+(h-11)+'" text-anchor="middle">'+escape(d.kind==='time'?this.L(r):String(i+1))+'</text>').join('');
  return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+escape(this.L(d.title)+' · '+rows.map(r=>this.L(r)+' '+this.n(r[2])).join(', '))+'">'+grid+chart+labels+'</svg>';
 }
 refresh(){
  const d=this.current(),s=this.state,i=clampIndex(d,s.selection),a=clampIndex(d,s.comparison),row=d.rows[i],unit=this.L(d.unit),max=d.unit[0]==='%'?100:Math.max(1,...d.rows.map(r=>r[2]));
  s.selection=i;s.comparison=a;
  const set=(name,value)=>{const x=this.el.querySelector('[data-lab-'+name+']');if(x)x.textContent=value};
  const width=(name,value)=>{const x=this.el.querySelector('[data-lab-'+name+']');if(x)x.style.width=Math.min(100,Math.max(0,value))+'%'};
  const graph=this.el.querySelector('[data-lab-graph]');
  if(!graph.children.length)graph.innerHTML=this.graphMarkup(d,i);
  else if(d.kind==='time'){const point=graph.querySelector('.lab-selected-point'),all=d.rows,m=d.unit[0]==='%'?100:Math.max(1,...all.map(r=>r[2]))*1.08,x=45+i/Math.max(1,all.length-1)*298,y=12+(1-row[2]/m)*156;if(point)point.style.transform='translate('+x+'px,'+y+'px)'}
  else graph.querySelectorAll('[data-lab-chart-index]').forEach(el=>el.classList.toggle('selected',Number(el.dataset.labChartIndex)===i));
  set('current-label',this.L(row));set('current-value',this.n(row[2]));set('unit',unit);width('meter',row[2]/max*100);
  set('current-note',this.L(d.note));set('map-caption',d.id==='prefecture'||d.id==='alarm-regions'?this.t('公開済みの地域別数値 · 選択地点を強調','Published regional values · selected location highlighted'):s.mode==='quake'?this.t('光点は主な災害記録（年次統計とは別の資料・位置は概略）','Highlighted locations: selected historical records, not the annual distribution'):this.t('全国統計の表示 · 危険度・分布を示す地図ではありません','National statistics · not a hazard or distribution map'));
  const list=this.el.querySelector('[data-lab-bars]');
  if(!list.children.length)list.innerHTML=d.rows.map((r,j)=>'<button class="lab-bar-row" data-lab-row="'+j+'" aria-pressed="false"><span>'+escape(this.L(r))+'</span><div class="lab-bar-track"><i style="width:'+r[2]/max*100+'%"></i></div><b>'+escape(this.n(r[2]))+'</b></button>').join('');
  this.el.querySelectorAll('[data-lab-row]').forEach(b=>{b.setAttribute('aria-pressed',String(+b.dataset.labRow===i));if(b.hasAttribute('data-lab-pin'))b.classList.toggle('active',+b.dataset.labRow===i)});
  for(const role of ['selection','comparison']){
   const input=this.el.querySelector('[data-lab-range="'+role+'"]'),idx=s[role];
   input.value=idx;input.style.setProperty('--fill',pct(idx,0,d.rows.length-1)+'%');input.setAttribute('aria-valuetext',this.L(d.rows[idx])+' · '+valueLabel(d.rows[idx][2],unit,this.lang));
   this.el.querySelector('[data-lab-output="'+role+'"]').textContent=this.L(d.rows[idx]);
  }
  const c=comparisonValues(d,a,i);set('a-label','A · '+this.L(c.first));set('b-label','B · '+this.L(c.second));set('a-value',valueLabel(c.first[2],unit,this.lang));set('b-value',valueLabel(c.second[2],unit,this.lang));
  width('a-bar',c.first[2]/max*100);width('b-bar',c.second[2]/max*100);
  set('difference',signed(c.delta,this.lang)+(c.percentPoints?this.t(' pt',' pp'):' '+unit));
  set('ratio',c.ratio===null?this.t('倍率は算出不可（A=0）','Ratio unavailable (A=0)'):this.n(c.ratio)+this.t(' 倍',' ×'));
 }
 simulationMarkup(){
  const cfg=[['people','人数','People','人',''],['days','日数','Days','日',''],['water','1人1日・水の仮定','Water per person/day','L','L'],['meals','1人1日・食事の仮定','Meals per person/day','食','meals'],['stockWater','現在の水の備蓄','Water on hand','L','L'],['stockMeals','現在の食事の備蓄','Meals on hand','食','meals']];
  const controls=cfg.map(([key,ja,en,uj,ue])=>{const [min,max,step]=SIM_LIMITS[key];return '<label class="lab-range sim-range"><span>'+this.t(ja,en)+'<output data-sim-output="'+key+'" data-unit="'+this.t(uj,ue)+'"></output></span><input type="range" data-lab-sim="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+this.state[key]+'" aria-label="'+this.t(ja,en)+'"></label>'});
  return '<div class="lab-grid sim-grid"><div class="lab-wing lab-wing-left">'+this.panel('lab-sim-controls',this.title(this.t('条件を変更する','Change assumptions'))+controls.slice(0,4).join(''))+this.panel('lab-sim-stock',this.title(this.t('備蓄量を調整する','Adjust current stock'))+controls.slice(4).join(''))+'</div><div class="lab-core">'+this.panel('lab-sim-main',this.title(this.t('備蓄のシミュレーション','Supply simulation'))+'<div class="lab-sim-photo"><span>'+this.t('学習用イメージ','Illustrative image')+'</span></div><div class="lab-sim-results"><div><span>WATER · '+this.t('水','Water')+'</span><strong data-sim-total="water"></strong><small>L</small></div><div><span>MEALS · '+this.t('食事','Meals')+'</span><strong data-sim-total="meals"></strong><small>'+this.t('食','meals')+'</small></div></div><p class="lab-sim-note">'+this.t('人数 × 日数 × 1人1日の仮定で計算します。設定値は練習用で、実際に必要な量を保証するものではありません。','People × days × your daily assumption. These are exercise values, not real-world supply recommendations.')+'</p>')+this.panel('lab-sim-formula',this.title(this.t('計算式','Calculation'))+'<div data-sim-formula></div>')+'</div><div class="lab-wing lab-wing-right">'+this.panel('lab-sim-coverage',this.title(this.t('備蓄の充足率','Supply coverage'))+'<div class="lab-gauges"><div><div class="lab-gauge" data-sim-gauge="water"><strong data-sim-coverage="water"></strong></div><span>'+this.t('飲料水','Water')+'</span></div><div><div class="lab-gauge" data-sim-gauge="meals"><strong data-sim-coverage="meals"></strong></div><span>'+this.t('食料品','Meals')+'</span></div></div>')+this.panel('lab-sim-gap',this.title(this.t('設定した目標までの不足','Gap to your assumed target'))+'<div class="lab-gap-row"><span>'+this.t('飲料水','Water')+'</span><strong data-sim-gap="water"></strong></div><div class="lab-gap-row"><span>'+this.t('食料品','Meals')+'</span><strong data-sim-gap="meals"></strong></div><p>'+this.t('目標・備蓄量を動かして変化を観察しよう。','Change targets and existing stock to see what happens.')+'</p><button class="lab-detail-link" data-card="home-stock">'+this.t('家庭の備蓄に関する調査を見る','View household stock survey')+' ↗</button>')+'</div></div>';
 }
 refreshSimulation(){
  const s=this.state,totals=simulationTotals(s);
  for(const [key,[min,max]] of Object.entries(SIM_LIMITS)){const i=this.el.querySelector('[data-lab-sim="'+key+'"]'),o=this.el.querySelector('[data-sim-output="'+key+'"]');if(!i||!o)continue;i.value=s[key];i.style.setProperty('--fill',pct(s[key],min,max)+'%');o.value=this.n(s[key])+' '+o.dataset.unit;i.setAttribute('aria-valuetext',o.value);}
  for(const key of ['water','meals']){
   this.el.querySelector('[data-sim-total="'+key+'"]').textContent=this.n(totals[key]);
   const rate=totals[key==='water'?'waterCoverage':'mealCoverage']*100;
   this.el.querySelector('[data-sim-gauge="'+key+'"]').style.setProperty('--amount',rate+'%');
   this.el.querySelector('[data-sim-coverage="'+key+'"]').textContent=this.n(rate)+'%';
   this.el.querySelector('[data-sim-gap="'+key+'"]').textContent=this.n(totals[key==='water'?'waterGap':'mealGap'])+(key==='water'?' L':this.t(' 食',' meals'));
  }
  this.el.querySelector('[data-sim-formula]').textContent=s.people+' × '+s.days+' × '+s.water+' = '+this.n(totals.water)+' L  /  '+s.people+' × '+s.days+' × '+s.meals+' = '+this.n(totals.meals)+this.t(' 食',' meals');
 }
}
