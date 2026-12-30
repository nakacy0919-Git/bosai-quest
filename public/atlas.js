import {MITIGATION_EXHIBITS,MITIGATION_TOPICS,topicLabel} from './atlas-mitigation.js?v=mitigation1';
import {mitigationCard,mitigationDetail,playMitigationVideo} from './atlas-mitigation-view.js?v=mitigation1';
import {AtlasDataLab} from './atlas-data-lab.js?v=mitigation1';
import {initialLabState} from './atlas-lab-model.js?v=interactive1';
import {records} from './atlas-archive.js';
import {VOL4_EXHIBITS,vol4Preview,vol4Detail} from './atlas-vol4.js?v=lab4-release';
import {AtlasReader} from './atlas-reader.js?v=mitigation1';
import {ROOM_SECTORS,angleText,renderPanorama,PanoramaScene} from './atlas-panorama.js?v=mitigation1';
import {STAT_EXHIBITS,STAT_SOURCES,STAT_SECTORS} from './atlas-statistics.js?v=20261229observatory';
import {statPreview,statDetail,statQuiz,checkStatQuiz,statSelect,paintLine} from './atlas-charts.js?v=lab4';
import {GALLERY,REGION_ROWS,ATLAS_STATS as S,ATLAS_SOURCES as baseSources} from './atlas-data.js?v=20261229atlas';
import {MISSION_EXHIBITS,LIBRARY_EXHIBITS,SECTORS,GAME_COUNTS,CATALOGS,relatedQuestion} from './atlas-room.js?v=20261229observatory';
import {localizeQuestion,plain} from './quiz-bank.js?v=20261229atlas';
const sources={...baseSources,...STAT_SOURCES};
const EXHIBITS=[...GALLERY,...records,...STAT_EXHIBITS,...VOL4_EXHIBITS,...MITIGATION_EXHIBITS];
const dataCount=EXHIBITS.filter(c=>c.group==='data').length;
const angle=i=>String(Math.round(i*360/SECTORS.length)).padStart(3,'0')+'°';
let resizeObserver=null;
const root=document.querySelector('#atlas'),dialog=document.querySelector('#atlasDetail'),body=document.querySelector('#detailBody');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const params=new URLSearchParams(location.search);
const initialGroup=params.get('group');
let screen=initialGroup||params.get('view')==='room'?'room':'lab',lab=null;const labState=initialLabState();
let sector=Math.max(0,ROOM_SECTORS.findIndex(s=>s.id===(initialGroup==='info'?'info':initialGroup==='town'?'town':initialGroup==='mitigation'?'mitigation':'data'))),page=0,view='room',lang='ja',filter='all',query='',opener=null,activeExhibit=null,miniAttempt=0,scene=null,motion=true;
try{lang=localStorage.getItem('bq-atlas-lang')==='en'?'en':'ja'}catch{}
const tr=(ja,en)=>lang==='ja'?ja:en;
const pair=a=>a[lang==='ja'?0:1],fmt=n=>Number(n).toLocaleString(lang==='ja'?'ja-JP':'en-US');
const sectorLabel=c=>c.group==='mitigation'?topicLabel(c.topic,lang):c.vol4?tr('Vol.4 グラフ・比較データ','Vol.4 chart data'):c.sector?pair(STAT_SECTORS.find(v=>v.id===c.sector)?.label??ROOM_SECTORS.find(v=>v.id===c.sector).label):labels()[c.group];
const labels=()=>({all:tr('すべて','All'),mitigation:tr('減災の取り組み','Disaster risk reduction'),archive:tr('災害資料集','Archive'),town:tr('まちの防災設備','Disaster-ready town'),info:tr('情報と多文化共生','Alerts & inclusion'),data:tr('データギャラリー','Data gallery'),mission:tr('ゲーム資料','Game exhibits'),library:tr('知識ライブラリー','Knowledge library')});
const dates={residents:()=>tr('2026年6月末','End of June 2026'),app:()=>tr('2026年11月末','End of Nov. 2026')};
const photo=(p,large=false)=>p==='number'?'<div class="number-art"><span>DISASTER MESSAGE</span><b>171</b><small>'+tr('災害用伝言ダイヤル','Disaster message dial')+'</small></div>':'<div class="photo-frame'+(large?' large':'')+'"><div class="photo '+esc(p)+'" aria-hidden="true"></div><span class="photo-tag">'+tr('学習用イメージ','Illustrative image')+'</span></div>';
function barRows(rows,max,mini=false){return '<div class="bar-list'+(mini?' mini':'')+'">'+rows.map(([label,value])=>'<div class="bar-row"><span>'+esc(label)+'</span><div class="track" aria-hidden="true"><i style="width:'+Math.min(100,Math.max(0,100*value/max)).toFixed(2)+'%"></i></div><b>'+fmt(value)+'</b></div>').join('')+'</div>'}
function chartRows(kind){
 if(kind==='nationality'){const r=S.residents.nationality.map(([ja,en,v])=>[tr(ja,en),v]);return [...r,[tr('その他の国籍・地域','Other nationalities / regions'),S.residents.total-r.reduce((a,b)=>a+b[1],0)]]}
 if(kind==='prefecture')return REGION_ROWS.map(([ja,en,v])=>[tr(ja,en),v]);
 if(kind==='trend')return S.residents.history.map(([y,v])=>[y,v]);
 return [];
}
function table(rows,heading){return '<div class="table-scroll"><table><thead><tr><th scope="col">'+esc(heading)+'</th><th scope="col">'+tr('人数（人）','People')+'</th></tr></thead><tbody>'+rows.map(([k,v])=>'<tr><th scope="row">'+esc(k)+'</th><td>'+fmt(v)+'</td></tr>').join('')+'</tbody></table></div>'}
function preview(c){
 if(c.chart==='stat')return statPreview(c,lang);
 if(c.chart==='trend'){const rows=chartRows('trend');return '<div class="chart-preview"><span>'+dates.residents()+'</span><strong>'+fmt(S.residents.total)+'</strong><small>'+tr('在留外国人（人）','foreign residents')+'</small><div class="spark-bars" aria-hidden="true">'+rows.map(([y,v])=>'<i style="height:'+100*v/4500000+'%" title="'+esc(y)+'"></i>').join('')+'</div><div class="spark-axis"><span>2012</span><span>2026.6</span></div></div>'}
 if(c.chart==='nationality'||c.chart==='prefecture'){const rows=chartRows(c.chart).slice(0,4);return '<div class="chart-preview"><span>'+dates.residents()+'</span>'+barRows(rows,Math.max(...rows.map(r=>r[1])),true)+'</div>'}
 if(c.chart==='downloads')return '<div class="chart-preview downloads"><span>'+dates.app()+'</span><strong>'+tr('約198万','≈ 1.98M')+'</strong><small>'+tr('ダウンロード','downloads')+'</small><p>'+tr('利用者数とは異なります','Not the number of users')+'</p></div>';
 return '<div class="chart-preview lang-card"><span>'+dates.app()+'</span><strong>15 <small>'+tr('言語版','versions')+'</small></strong><div class="language-chips">'+S.app.languageNames.slice(0,6).map(n=>'<span>'+esc(n)+'</span>').join('')+'<span>+9</span></div></div>';
}
function card(c){
 if(c.group==='mitigation')return mitigationCard(c,lang);
 if(c.vol4)return '<button class="tile vol4-tile" data-card="'+esc(c.id)+'">'+vol4Preview(c)+'<div class="tile-copy"><span class="category">VOL.4</span><h3>'+esc(pair(c.title))+'</h3><p>'+esc(c.vol4.status)+'</p></div></button>';
 if(c.item)return '<button class="tile document" data-card="'+c.id+'"><span>'+esc(c.topic)+'　·　'+esc(c.item.発生日||'2026.12 編集')+'</span><strong>'+esc(pair(c.title))+'</strong><small>'+esc(c.item.規模||c.item.分類||tr('参考資料・原典未照合','Reference · unverified'))+'</small></button>';
 return '<button class="tile" '+(c.sector?'data-zone="'+c.sector+'" ':'')+'type="button" data-card="'+esc(c.id)+'" aria-label="'+esc(pair(c.title)+' – '+tr('詳しく見る','Explore'))+'">'+ (c.chart?preview(c):c.quizCount?'<div class="catalog-preview"><span>'+esc(c.icon)+'</span><strong>'+c.quizCount+'</strong><small>'+tr(c.group==='library'?'収録問題':'収録項目',c.group==='library'?'questions':'items')+'</small></div>':photo(c.photo))+'<div class="tile-copy"><span class="category">'+esc(sectorLabel(c))+'</span><h3>'+esc(pair(c.title))+'</h3><p>'+esc(pair(c.question))+'</p><span class="tile-more">'+tr('詳しく見る','Explore')+' <b aria-hidden="true"></b></span></div></button>'}
document.addEventListener("error",e=>{if(e.target instanceof HTMLImageElement&&e.target.classList.contains("mit-thumb"))e.target.hidden=true},true);
function shell(){
 scene?.destroy();scene=null;lab?.destroy();lab=null;cancelRotation();
 document.documentElement.lang=lang;
 document.title=tr('BOSAI ATLAS | 防災データラボ','BOSAI ATLAS | Disaster Data Lab');
 document.body.classList.toggle('atlas-room-mode',screen==='room');
 document.body.classList.toggle('atlas-interactive-mode',screen==='lab');
 document.body.classList.toggle('atlas-list-mode',false);
 document.querySelector('.brand span').textContent=tr('防災データラボ','Disaster Data Lab');

 document.querySelector('#langToggle').textContent=tr('EN','日本語');
 document.querySelector('#homeLink').textContent=tr('⌂ ホーム','⌂ Home');
 document.querySelector('#browseToggle').textContent=tr('⌕ 検索','⌕ Search');
 document.querySelector('#labToggle').textContent=screen==='lab'?tr('◉ 360° 展示','◉ 360° room'):tr('▥ データ実験室','▥ Data lab');
 document.querySelector('#closeDetail').setAttribute('aria-label',tr('閉じる','Close'));
 updateMotion();
 root.innerHTML='<section id="room" class="p-observatory"  aria-label="'+tr('360度防災データ展示室','360-degree disaster data observatory')+'"><div id="roomSpace"><canvas class="p-room-canvas" aria-hidden="true"></canvas><div class="p-panels"></div></div><div class="p-nav-floor"><button class="p-turn" data-turn="-1" aria-label="'+tr('左へ回転','Turn left')+'">‹</button><div class="p-compass" id="compass" aria-label="'+tr('展示室を選ぶ','Select gallery')+'"></div><button class="p-turn" data-turn="1" aria-label="'+tr('右へ回転','Turn right')+'">›</button><div class="p-angle"></div><div class="p-sector-current" aria-live="polite"></div></div><div class="p-mobile-sector"></div><div class="p-mobile-list"></div><div class="p-room-instructions">'+tr('← → キー・スワイプで360°回転','Arrow keys or swipe to rotate')+'</div><div class="p-room-help"></div></section><dialog id="gallery" class="gallery" aria-labelledby="listTitle"><button class="close" data-close-list aria-label="'+tr('閉じる','Close')+'">×</button><div class="gallery-head"><div><h2 id="listTitle">'+tr('全展示・検索','All exhibits')+'</h2><p>'+tr('画像・統計・災害資料から探す。','Browse imagery, statistics and disaster records.')+'</p></div><label class="search"><span aria-hidden="true">⌕</span><input id="search" type="search" placeholder="'+tr('災害名・地域・設備を検索','Search topics')+'" aria-label="'+tr('ギャラリーを検索','Search gallery')+'" value="'+esc(query)+'"></label></div><div class="filters" aria-label="'+tr('カテゴリー','Categories')+'">'+Object.entries({all:labels().all,archive:labels().archive,data:labels().data,mitigation:labels().mitigation,vol4:'Vol.4',...Object.fromEntries(ROOM_SECTORS.filter(v=>v.id!=="library"&&v.id!=="mitigation").map(v=>['sector:'+v.id,pair(v.label)]))}).map(([key,label])=>'<button data-filter="'+key+'" aria-pressed="'+(filter===key)+'">'+esc(label)+'</button>').join('')+'</div><div class="mit-gallery-filters" hidden></div><div class="results-heading"><span id="resultCount" aria-live="polite"></span><span>'+tr('写真・映像は各展示に出典を表示','Photo and video credits in each exhibit')+'</span></div><div id="tiles"></div><footer><p>'+tr('既存統計：2026年12月29日確認。減災メディア：2026年12月30日公開元確認。公表資料の基準日時点の値であり、リアルタイム値ではありません。追加提供資料は原典未照合。','Existing statistics checked Dec. 29; mitigation sources checked Dec. 30, 2026. Published snapshots, not live data. Supplied references have not been independently verified.')+'</p><p>'+tr('実際の災害時は自治体等の最新情報に従ってください。','In an emergency, follow current official guidance.')+'</p></footer></dialog>';
 if(screen==='room'){renderRoom();const r=root.querySelector('#room');scene=new PanoramaScene(r,EXHIBITS,lang,motion);r._pScene=scene}
 else{root.querySelector('#room').hidden=true;const area=document.createElement('section');area.id='atlasLab';root.prepend(area);lab=new AtlasDataLab(area,labState,lang,{motion,onRoom:id=>{const index=ROOM_SECTORS.findIndex(s=>s.id===id);if(index>=0)sector=index;switchScreen('room')},onBrowse:()=>browse()})}
 if(view==='list')renderTiles();
}
function switchScreen(next){screen=next;view='room';shell();window.scrollTo(0,0)}
function updateMotion(){
 const b=document.querySelector('#motionToggle');b.textContent=motion?'Ⅱ':'▶';
 b.setAttribute('aria-pressed',String(motion));b.setAttribute('aria-label',motion?tr('光のアニメーションを停止','Pause ambient animation'):tr('光のアニメーションを再開','Resume ambient animation'));
}
let galleryPage=0,mitTopic='all',mitType='all';
function renderTiles(){
 const q=query.trim().toLowerCase(),sectorFilter=filter.startsWith('sector:')?ROOM_SECTORS.find(v=>v.id===filter.slice(7)):null;
 const inMit=filter==='mitigation'||filter==='sector:mitigation';
 const mf=document.querySelector('.mit-gallery-filters');mf.hidden=!inMit;
 mf.innerHTML=inMit?'<div>'+[['all',tr('全テーマ','All themes')],...MITIGATION_TOPICS.map(x=>[x[0],topicLabel(x[0],lang)])].map(([id,label])=>'<button data-mit-filter="'+id+'" aria-pressed="'+(mitTopic===id)+'">'+esc(label)+'</button>').join('')+'</div><div>'+[['all',tr('すべて','All media')],['video',tr('映像','Video')],['photo',tr('写真','Photo')]].map(([id,label])=>'<button data-mit-type="'+id+'" aria-pressed="'+(mitType===id)+'">'+esc(label)+'</button>').join('')+'</div>':'';
 const entries=EXHIBITS.filter(c=>(filter==='all'||filter===c.group||filter===c.sector||filter==='vol4'&&c.vol4||sectorFilter?.ids.includes(c.id))&&(!inMit||(mitTopic==='all'||mitTopic===c.topic)&&(mitType==='all'||mitType===c.media?.kind))&&(!q||[c.title,c.question,c.normal,c.emergency,c.action,c.summary,c.publisher,topicLabel(c.topic,lang),c.period,c.insight,c.note,c.rows,JSON.stringify(c.item??c.vol4)].flat().filter(Boolean).join(' ').toLowerCase().includes(q)));
 const count=innerWidth<600?2:innerWidth<1000?3:4, perPage=innerHeight<600?Math.min(count,2):count;
 const total=Math.max(1,Math.ceil(entries.length/perPage));galleryPage=Math.min(galleryPage,total-1);
 document.querySelector('#resultCount').textContent=tr(entries.length+' 件',entries.length+' exhibits');
 document.querySelector('#tiles').innerHTML=entries.length?'<div class="gallery-grid">'+entries.slice(galleryPage*perPage,(galleryPage+1)*perPage).map(card).join('')+'</div><nav class="gallery-pages"><button data-gallery-page="-1" '+(galleryPage===0?'disabled':'')+'>◀ '+tr('前へ','Back')+'</button><span>'+(galleryPage+1)+' / '+total+'</span><button data-gallery-page="1" '+(galleryPage===total-1?'disabled':'')+'>'+tr('さらに見る','More')+' ▶</button></nav>':'<div class="empty">'+tr('一致するカードがありません。別の言葉で検索してください。','No matching cards. Try another search.')+'</div>';
}
function renderRoom(direction=0){
 const room=root.querySelector('#room');renderPanorama(room,{sector,page,exhibits:EXHIBITS,lang,direction});
}
let rotationTimer=null,rotationTarget=null;
function cancelRotation(){clearTimeout(rotationTimer);rotationTimer=null;rotationTarget=null;root.querySelector('#room')?.classList.remove('p-rotating')}
function navigate(n,step=n-sector){
 cancelRotation();if(!step)return;
 if(!motion||matchMedia('(prefers-reduced-motion: reduce)').matches){sector=n;page=0;renderRoom();return}
 const sign=Math.sign(step),distance=Math.abs(step),interval=distance===1?360:Math.max(145,260-distance*12);
 rotationTarget=n;const room=root.querySelector('#room');room.classList.add('p-rotating');
 let left=distance;
 function next(){sector=(sector+sign+ROOM_SECTORS.length)%ROOM_SECTORS.length;page=0;renderRoom(sign);if(--left>0){rotationTimer=setTimeout(next,interval)}else{rotationTimer=setTimeout(()=>{cancelRotation();root.querySelector('#compass [aria-pressed=true]')?.focus({preventScroll:true})},360)}}
 next();
}
function rotate(step){const target=(sector+step+ROOM_SECTORS.length)%ROOM_SECTORS.length;navigate(target,step)}
function browse(f='all',focus=true,topic='all'){if(f==='sector:library')f='archive';if(f==='sector:mitigation')f='mitigation';mitTopic=topic;mitType='all';view='list';filter=f;query='';galleryPage=0;cancelRotation();
 const list=root.querySelector('#gallery');
 list.querySelector('input').value='';
 list.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===f)));
 renderTiles();list.onclose=()=>{view='room'};list.showModal();list.scrollTop=0;if(focus)root.querySelector('#search').focus()}
function gameDetail(c){
 if(c.catalog){let rows=CATALOGS[c.catalog];return '<p>'+tr('ゲーム内の架空の学習資料。実際の参加者の個人情報や、開催中の回答・進捗は含まれません。','Fictional exercise data. No participant details, live progress or solutions are shown.')+'</p><div class="catalog-list">'+rows.map(r=>'<div>'+ (Array.isArray(r)?'<b>'+esc(r[0])+'</b><span>'+esc(r.slice(1).join(' · '))+'</span>':esc(r))+'</div>').join('')+'</div>'}
 if(c.mission)return photo(c.photo,true)+'<div class="action-note"><h3>'+tr('このミッションで学ぶこと','Learning goal')+'</h3><p>'+esc(pair(c.question))+'</p></div><p>'+esc(pair(c.detail))+'</p>';
 return '<div class="big-stat"><strong>'+c.quizCount+'</strong><span>'+tr('収録問題','questions available')+'</span></div><p>'+esc(pair(c.question))+'</p>';
}
function infoDetail(c){
 return photo(c.photo,true)+'<div class="comparison"><section><span>'+tr('平常時','Everyday')+'</span><p>'+esc(pair(c.normal))+'</p></section><section><span>'+tr('災害時','Emergency')+'</span><p>'+esc(pair(c.emergency))+'</p></section></div><div class="action-note"><h3>'+tr('今からできること','What you can do now')+'</h3><p>'+esc(pair(c.action))+'</p></div>';
}
function dataDetail(c){
 if(c.chart==='stat')return statDetail(c,lang);
 const foot='<p class="data-note">'+tr('在留外国人数＝中長期在留者と特別永住者。短期滞在者（旅行者など）は含みません。','Foreign residents here are mid- to long-term and special permanent residents; short-term visitors are excluded.')+'</p>';
 if(c.chart==='trend')return '<div class="big-stat"><strong>'+fmt(S.residents.total)+'</strong><span>'+tr('人 · 2026年6月末','people · end of June 2026')+'</span><small>'+tr('前年末から +3.8%（155,631人増）','+3.8% from end-2025 (+155,631 people)')+'</small></div><div class="chart-block"><h3>'+tr('人数の推移（横棒・ゼロ基準）','Population trend (bars start at zero)')+'</h3>'+barRows(chartRows('trend'),4500000)+'</div>'+table(chartRows('trend'),tr('基準年（2026年のみ6月末）','Year-end, except June 2026'))+foot+'<div class="action-note">'+tr('考えよう：地域の防災情報はどのような言語・手段で届けるとよいだろう？','Discuss: how can local disaster information reach different residents?')+'</div>';
 if(c.chart==='nationality'){const r=chartRows('nationality');return '<div class="chart-block"><h3>'+tr('国籍・地域別の内訳（抜粋＋その他）','Selected nationalities / regions + other')+'</h3><p>'+dates.residents()+' · '+tr('単位：人','Unit: people')+'</p>'+barRows(r,Math.max(...r.map(x=>x[1])))+'</div>'+table(r,tr('国籍・地域','Nationality / region'))+foot+'<div class="action-note">'+tr('国籍は使用言語や必要な支援を示すものではありません。本人の希望を尋ねましょう。','Nationality does not indicate language or support needs. Ask the person what works for them.')+'</div>'}
 if(c.chart==='prefecture'){const r=chartRows('prefecture');return '<div class="chart-block"><h3>'+tr('都道府県別（上位5都府県＋静岡の比較）','Top five prefectures + Shizuoka for comparison')+'</h3><p>'+dates.residents()+' · '+tr('単位：人','Unit: people')+'</p>'+barRows(r,850000)+'</div>'+table(r,tr('都道府県','Prefecture'))+foot+'<div class="action-note">'+tr('考えよう：愛知県の中でも市町村の状況は異なります。住んでいる地域の統計や防災案内も確認しよう。','Discuss: municipalities differ within Aichi. Check local statistics and preparedness guidance.')+'</div>'}
 if(c.chart==='downloads')return '<div class="big-stat"><strong>'+tr('約198万','≈1,980,000')+'</strong><span>'+tr('ダウンロード · 2026年11月末','downloads · end of November 2026')+'</span></div><p>'+tr('アールシーソリューションの公表値。訪日旅行者向けに開発されたアプリであり、日本に住む外国籍の人だけの数ではありません。','Reported by RC Solution. The app was designed for visitors; downloads are not limited to foreign residents in Japan.')+'</p><div class="action-note"><h3>'+tr('数字を読み間違えない','Read the number correctly')+'</h3><p>'+tr('この値はダウンロード回数で、人数、実利用者数、外国人住民の普及率とは異なります。在留外国人数との分母・対象・基準日が違うため割り算で利用率を求めることはできません。','Downloads are not unique people, active users or adoption among foreign residents. The population, denominator and date differ, so do not divide downloads by residents to claim an adoption rate.')+'</p></div><a class="official" target="_blank" rel="noopener noreferrer" href="'+sources.safetyTips.url+'">'+tr('公式アプリ案内・入手方法','Official app information and download options')+'</a>';
 return '<div class="big-stat"><strong>15</strong><span>'+tr('言語版（14か国語）','language versions (14 languages)')+'</span><small>'+dates.app()+'</small></div><div class="language-chips detail">'+S.app.languageNames.map(n=>'<span>'+esc(n)+'</span>').join('')+'</div><p>'+tr('中国語は簡体字・繁体字を別々の言語版として数えています。','Simplified and Traditional Chinese are counted as separate versions.')+'</p><div class="action-note">'+tr('言語を選べることだけでなく、通知を受け取れる設定、理解できる伝え方、別の情報手段も確認しましょう。','Check not only language choice but notifications, understandable communication and backup sources.')+'</div>';
}
function archiveDetail(c){
 const series={
  'doc-9-0':['火災の分類（件）',()=>Object.entries(c.item.火災の分類).map(([k,v])=>[k,v.件数])],
  'doc-10-0':['地震保険の世帯加入率（％）',()=>Object.entries(c.item.都道府県の例).map(([k,v])=>[k,v['世帯加入率（％）']])],
  'doc-6-0':['学校の防災設備（％）',()=>Object.entries(c.item['防災設備（2024年11月・％）'])],
  'doc-5-0':['3日分以上の備蓄（％）',()=>Object.entries(c.item['内閣府調査（2025年8月）']['3日分以上の備蓄（％）'])]
 }[c.id];
 let chart='';
 if(series){
  const rows=series[1]().filter(r=>Number.isFinite(r[1]));
  if(rows.length)chart='<section class="sheet"><h3>'+esc(series[0])+'</h3>'+barRows(rows,series[0].includes('％')?100:Math.max(...rows.map(r=>r[1])))+'</section>';
 }
 
 function group(obj,heading=""){
 const entries=Object.entries(obj), pct=/％|割合|備蓄|調査|話し合|拡散|対策|回答|理由/.test(heading)&&entries.length>1&&entries.every(([k])=>!/[件人年数]|活火山数/.test(k))&&entries.every(([,v])=>typeof v==='number'&&v>=0&&v<=100);
 return entries.map(([key,v])=>{
 const k=key==='title'?'調査名':Array.isArray(obj)?v?.名称||v?.原因||String(+key+1):key;
 if(v&&typeof v==='object')return '<section class="sheet"><h3>'+esc(k)+'</h3>'+group(v,k)+'</section>';
 const val=typeof v==='boolean'?(v?'あり':'なし'):v;
 const value=key==='出典URL'&&/^https:\/\//.test(v)?'<a target="_blank" rel="noopener noreferrer" href="'+esc(v)+'">'+esc(new URL(v).hostname)+'</a>':esc(val);
 return '<div class="field"><b>'+esc(k)+'</b><span>'+value+(pct?'<i style="width:'+v+'%"></i>':'')+'</span></div>'
 }).join('')
 }
 return '<div class="notice">'+tr('提供資料（2026年12月編集）｜原典未照合。数値・想定は資料記載時点のものです。','Japanese reference · Dec 2026 · Not independently verified.')+'</div>'+chart+group(c.item)
}
let reader=null;
function show(id,trigger){
 const c=EXHIBITS.find(x=>x.id===id);if(!c)return;
 cancelRotation();reader?.destroy();dialog.dataset.theme=c.item?'archive':c.vol4?c.sector:c.group;opener=trigger;activeExhibit=c;miniAttempt=0;
 const header='<span class="category">'+esc(sectorLabel(c))+'</span><h2 id="detailTitle">'+esc(pair(c.title))+'</h2><p class="detail-question">'+esc(pair(c.question))+'</p>';
 const html=(c.group==='mitigation'?mitigationDetail(c,lang):c.vol4?vol4Detail(c,lang):c.item?archiveDetail(c):c.chart?dataDetail(c):infoDetail(c))+(c.sources?.length?'<section class="sources"><h3>'+tr('出典・もっと詳しく','Sources & further reading')+'</h3>'+c.sources.map(key=>'<a href="'+esc(sources[key].url)+'" target="_blank" rel="noopener noreferrer">'+esc(sources[key].name)+'</a>').join('')+'</section>':'');
 dialog.showModal();reader=new AtlasReader(body,lang,p=>{if(c.chartType==='line')paintLine(c,lang,p)});reader.open(header,html,!c.chart&&!c.item&&!c.vol4);document.querySelector('#closeDetail').focus();
}
root.addEventListener('click',e=>{
 const turn=e.target.closest('[data-turn]'),jump=e.target.closest('[data-sector]'),f=e.target.closest('[data-filter]'),c=e.target.closest('[data-card]'),sectorList=e.target.closest('[data-sector-list]');
 if(e.target.closest('[data-close-list]'))root.querySelector('#gallery').close();
 else if(e.target.closest('[data-stat-gallery]'))browse('data');
 else if(e.target.closest('[data-browse-all]'))browse();
 else if(e.target.closest('[data-mit-topic]'))browse('mitigation',false,e.target.closest('[data-mit-topic]').dataset.mitTopic);
 else if(e.target.closest('[data-mit-filter]')){mitTopic=e.target.closest('[data-mit-filter]').dataset.mitFilter;galleryPage=0;renderTiles();root.querySelector('[data-mit-filter="'+mitTopic+'"]')?.focus()}
 else if(e.target.closest('[data-mit-type]')){mitType=e.target.closest('[data-mit-type]').dataset.mitType;galleryPage=0;renderTiles();root.querySelector('[data-mit-type="'+mitType+'"]')?.focus()}
 else if(sectorList)browse('sector:'+sectorList.dataset.sectorList);
 else if(turn){rotate(Number(turn.dataset.turn));root.querySelector('.p-nav-floor [data-turn="'+turn.dataset.turn+'"]')?.focus()}
 else if(jump){const n=Number(jump.dataset.sector);if(n===sector&&!rotationTarget)return browse('sector:'+ROOM_SECTORS[n].id);navigate(n)}
 else if(e.target.closest('[data-gallery-page]')){galleryPage+=Number(e.target.closest('[data-gallery-page]').dataset.galleryPage);renderTiles()}
 else if(f){galleryPage=0;mitTopic='all';mitType='all';filter=f.dataset.filter;root.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));renderTiles()}
 else if(c)show(c.dataset.card,c)
});
document.addEventListener('keydown',e=>{if(screen!=='room'||view!=='room'||dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,select'))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(e.key==='ArrowLeft'?-1:1)}});
let pointerStart=null,swipeTime=0;
root.addEventListener('pointerdown',e=>{if(view==='room'&&e.target.closest('#roomSpace')&&e.isPrimary&&e.button===0)pointerStart=[e.clientX,e.clientY]},{passive:true});
root.addEventListener('pointerup',e=>{if(!pointerStart)return;const x=e.clientX-pointerStart[0],y=e.clientY-pointerStart[1];pointerStart=null;if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y)*1.4){swipeTime=Date.now();rotate(x<0?1:-1)}},{passive:true});
root.addEventListener('pointercancel',()=>{pointerStart=null});
root.addEventListener('click',e=>{if(Date.now()-swipeTime<300){e.preventDefault();e.stopImmediatePropagation()}},true);
document.querySelector('#browseToggle').addEventListener('click',()=>{if(view==='room')browse();else root.querySelector('#gallery')?.close()});
document.querySelector('#labToggle').addEventListener('click',()=>switchScreen(screen==='lab'?'room':'lab'));
document.querySelector('#motionToggle').addEventListener('click',()=>{motion=!motion;updateMotion();scene?.setMotion(motion);lab?.setMotion(motion);if(!motion&&rotationTarget!==null){const n=rotationTarget;cancelRotation();sector=n;renderRoom()}});
dialog.addEventListener('click',e=>{const play=e.target.closest('[data-mit-play]');if(play){playMitigationVideo(play,activeExhibit,lang);return}const point=e.target.closest('[data-point]');if(point&&activeExhibit)statSelect(activeExhibit,lang,body,Number(point.dataset.point))});
root.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;galleryPage=0;renderTiles()}});
document.querySelector('#langToggle').addEventListener('click',()=>{lang=lang==='ja'?'en':'ja';try{localStorage.setItem('bq-atlas-lang',lang)}catch{}shell()});
document.querySelector('#closeDetail').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();reader?.move(e.key==='ArrowLeft'?-1:1)}});
let readerTouch=null;dialog.addEventListener('pointerdown',e=>{readerTouch=[e.clientX,e.clientY]});dialog.addEventListener('pointerup',e=>{if(readerTouch){const x=e.clientX-readerTouch[0],y=e.clientY-readerTouch[1];if(Math.abs(x)>65&&Math.abs(x)>Math.abs(y)*1.5)reader?.move(x<0?1:-1);readerTouch=null}});
window.addEventListener('resize',()=>{if(root.querySelector('#gallery')?.open)renderTiles()});
dialog.addEventListener('close',()=>{body.querySelectorAll('iframe').forEach(f=>f.remove());reader?.destroy();reader=null;resizeObserver?.disconnect();resizeObserver=null;if(opener?.isConnected)opener.focus();opener=null});
shell();
