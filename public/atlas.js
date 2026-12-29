import {STAT_EXHIBITS,STAT_SOURCES,STAT_SECTORS} from './atlas-statistics.js?v=20261229observatory';
import {statPreview,statDetail,statQuiz,checkStatQuiz,statSelect,paintLine} from './atlas-charts.js?v=20261229observatory';
import {GALLERY,REGION_ROWS,ATLAS_STATS as S,ATLAS_SOURCES as baseSources} from './atlas-data.js?v=20261229atlas';
import {MISSION_EXHIBITS,LIBRARY_EXHIBITS,SECTORS,GAME_COUNTS,CATALOGS,relatedQuestion} from './atlas-room.js?v=20261229observatory';
import {localizeQuestion,plain} from './quiz-bank.js?v=20261229atlas';
const sources={...baseSources,...STAT_SOURCES};
const EXHIBITS=[...GALLERY,...MISSION_EXHIBITS,...LIBRARY_EXHIBITS,...STAT_EXHIBITS];
const dataCount=EXHIBITS.filter(c=>c.group==='data').length;
const angle=i=>String(Math.round(i*360/SECTORS.length)).padStart(3,'0')+'°';
let resizeObserver=null;
const root=document.querySelector('#atlas'),dialog=document.querySelector('#atlasDetail'),body=document.querySelector('#detailBody');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const initialGroup=new URLSearchParams(location.search).get('group');
let sector=initialGroup==='data'?2:initialGroup==='info'?3:Math.max(0,SECTORS.findIndex(s=>s.id==='hazards')),page=0,view='room',lang='ja',filter=['town','info','data'].includes(initialGroup)?initialGroup:'all',query='',opener=null,activeExhibit=null,miniAttempt=0;
try{lang=localStorage.getItem('bq-atlas-lang')==='en'?'en':'ja'}catch{}
const tr=(ja,en)=>lang==='ja'?ja:en;
const pair=a=>a[lang==='ja'?0:1],fmt=n=>Number(n).toLocaleString(lang==='ja'?'ja-JP':'en-US');
const sectorLabel=c=>c.sector?pair(STAT_SECTORS.find(v=>v.id===c.sector).label):labels()[c.group];
const labels=()=>({all:tr('すべて','All'),town:tr('まちの防災設備','Disaster-ready town'),info:tr('情報と多文化共生','Alerts & inclusion'),data:tr('データギャラリー','Data gallery'),mission:tr('ゲーム資料','Game exhibits'),library:tr('知識ライブラリー','Knowledge library')});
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
function card(c){return '<button class="tile" '+(c.sector?'data-zone="'+c.sector+'" ':'')+'type="button" data-card="'+esc(c.id)+'" aria-label="'+esc(pair(c.title)+' – '+tr('詳しく見る','Explore'))+'">'+ (c.chart?preview(c):c.quizCount?'<div class="catalog-preview"><span>'+esc(c.icon)+'</span><strong>'+c.quizCount+'</strong><small>'+tr(c.group==='library'?'収録問題':'収録項目',c.group==='library'?'questions':'items')+'</small></div>':photo(c.photo))+'<div class="tile-copy"><span class="category">'+esc(sectorLabel(c))+'</span><h3>'+esc(pair(c.title))+'</h3><p>'+esc(pair(c.question))+'</p><span class="tile-more">'+tr('詳しく見る','Explore')+' <b aria-hidden="true">↗</b></span></div></button>'}
function shell(){
 document.documentElement.lang=lang;
 document.title=tr('BOSAI ATLAS | 防災ギャラリー','BOSAI ATLAS | Disaster preparedness gallery');
 document.querySelector('#quizLink').textContent=tr('クイズ','Quiz');document.querySelector('#langToggle').textContent=tr('EN','日本語');document.querySelector('#closeDetail').setAttribute('aria-label',tr('閉じる','Close'));
 root.innerHTML='<section class="room-intro"><div><p class="eyebrow">BOSAI ATLAS / DATA EXPLORER</p><h1>'+tr('360° 防災データラボ','360° Disaster Data Lab')+'</h1><p>'+tr('公的統計から、災害の実態と私たちの備えを読み解く。','Explore how disasters affect us and how we prepare, through official statistics.')+'</p></div><div class="mode-switch"><button data-view="room" aria-pressed="'+(view==='room')+'">'+tr('◉ 360° 展示','◉ 360° room')+'</button><button data-view="list" aria-pressed="'+(view==='list')+'">'+tr('▦ 一覧・検索','▦ Browse & search')+'</button></div></section><section class="observatory-hud" aria-label="'+tr('展示概要','Exhibition overview')+'"><div class="hud-stat"><b>'+EXHIBITS.length+'</b><span>'+tr('展示','Exhibits')+'</span></div><button class="hud-stat hud-action" data-stat-gallery><b>'+dataCount+'</b><span>'+tr('統計展示 ↗','Data exhibits ↗')+'</span></button><div class="hud-stat"><b>'+SECTORS.length+'</b><span>'+tr('展示エリア','Galleries')+'</span></div><div class="hud-source"><i></i><div><b>'+tr('公的統計を収録','Official data')+'</b><small>'+tr('基準日・出典付き／2026年12月確認','Dated & sourced / Dec. 2026')+'</small></div></div></section><section id="room" '+(view==='list'?'hidden':'')+' aria-label="'+tr('360度展示室','360-degree exhibition room')+'"><div class="room-navigation"><button class="turn" data-turn="-1" aria-label="'+tr('左へ回転','Turn left')+'">❮</button><div class="sector-heading"><span id="sectorAngle"></span><h2 id="sectorTitle"></h2></div><button class="turn" data-turn="1" aria-label="'+tr('右へ回転','Turn right')+'">❯</button></div><div class="room-space" id="roomSpace"><div class="room-ceiling"></div><div class="room-floor"></div><div class="wall wall-left" id="leftWall"></div><div class="wall wall-right" id="rightWall"></div><div class="room-monitors" id="monitors"></div></div><div class="room-controls"><div class="compass" id="compass"></div><div class="room-page" id="roomPage"></div></div><div class="room-meta"><span>'+EXHIBITS.length+' '+tr('展示モニター','exhibit monitors')+' · '+GAME_COUNTS.questions+' '+tr('収録クイズ','quiz questions')+'</span><span>'+tr('← → キー・スワイプでも回転','Arrow keys or swipe to turn')+'</span><span>'+tr('画像は学習用イメージ','Illustrative images')+'</span></div></section><section id="gallery" class="gallery" '+(view==='room'?'hidden':'')+'><div class="gallery-head"><div><h2>'+tr('全展示・検索','All exhibits')+'</h2><p>'+tr('画像・統計・ゲーム資料から探す。','Browse imagery, statistics and game exhibits.')+'</p></div><label class="search"><span aria-hidden="true">⌕</span><input id="search" type="search" placeholder="'+tr('設備・言葉を検索','Search topics')+'" aria-label="'+tr('ギャラリーを検索','Search gallery')+'" value="'+esc(query)+'"></label></div><div class="filters" aria-label="'+tr('カテゴリー','Categories')+'">'+Object.entries({...labels(),...Object.fromEntries(STAT_SECTORS.map(s=>[s.id,pair(s.label)]))}).map(([key,label])=>'<button data-filter="'+key+'" aria-pressed="'+(filter===key)+'">'+esc(label)+'</button>').join('')+'</div><div class="results-heading"><span id="resultCount" aria-live="polite"></span><span>'+tr('画像は学習用の生成イメージ','AI-generated learning illustrations')+'</span></div><div id="tiles"></div></section><footer><p>'+tr('統計確認日：2026年12月29日。公表資料の基準日時点の値であり、リアルタイム値ではありません。ゲーム資料は架空の学習設定です。','Sources checked Dec. 29, 2026. Published snapshots, not live data. Game exhibits are fictional learning scenarios.')+'</p><p>'+tr('実際の災害時は自治体等の最新情報に従ってください。','In an emergency, follow current official guidance.')+'</p></footer>';
 renderRoom();

 renderTiles();
}
function renderTiles(){
 const q=query.trim().toLowerCase();
 const entries=EXHIBITS.filter(c=>(filter==='all'||filter===c.group||filter===c.sector)&&(!q||[c.title,c.question,c.normal,c.emergency,c.action,c.period,c.insight,c.note,c.rows].flat().filter(Boolean).join(' ').toLowerCase().includes(q)));
 document.querySelector('#resultCount').textContent=tr(entries.length+' 件',entries.length+' exhibits');
 document.querySelector('#tiles').innerHTML=entries.length?['town','info','data',...STAT_SECTORS.map(s=>s.id),'mission','library'].map(g=>{const group=entries.filter(c=>(c.sector??c.group)===g);return group.length?'<section class="collection"><h3>'+esc(labels()[g]??pair(STAT_SECTORS.find(s=>s.id===g).label))+' <small>'+group.length+'</small></h3><div class="grid">'+group.map(card).join('')+'</div></section>':''}).join(''):'<div class="empty">'+tr('一致するカードがありません。別の言葉で検索してください。','No matching cards. Try another search.')+'</div>';
}
function renderRoom(direction=0){
 const s=SECTORS[sector],pages=Math.ceil(s.ids.length/6);
 page=Math.max(0,Math.min(page,pages-1));
 const prev=SECTORS[(sector+SECTORS.length-1)%SECTORS.length],next=SECTORS[(sector+1)%SECTORS.length];
 document.querySelector('#sectorAngle').textContent=angle(sector)+' / 360°';
 document.querySelector('#sectorTitle').textContent=pair(s.label);
 document.querySelector('#room').dataset.zone=s.id;
 const side=(v,d)=>'<button data-turn="'+d+'" class="side-monitor"><small>'+tr('隣の展示室','Adjacent gallery')+'</small><b>'+esc(pair(v.label))+'</b><div class="side-panels">'+v.ids.slice(0,4).map(id=>'<span>'+esc(pair(EXHIBITS.find(c=>c.id===id).title))+'</span>').join('')+'</div><strong>'+(d<0?'‹':'›')+'</strong></button>';
 document.querySelector('#leftWall').innerHTML=side(prev,-1);
 document.querySelector('#rightWall').innerHTML=side(next,1);
 const monitors=document.querySelector('#monitors');
 monitors.innerHTML=s.ids.slice(page*6,page*6+6).map(id=>card(EXHIBITS.find(c=>c.id===id))).join('');
 monitors.dataset.count=String(Math.min(6,s.ids.length-page*6));
 monitors.classList.remove('turn-left','turn-right');
 if(direction){void monitors.offsetWidth;monitors.classList.add(direction<0?'turn-left':'turn-right')}
 document.querySelector('#compass').innerHTML=SECTORS.map((v,i)=>'<button data-zone="'+v.id+'" data-sector="'+i+'" aria-pressed="'+(i===sector)+'"><span>'+angle(i)+'</span>'+esc(pair(v.label))+'</button>').join('');
 document.querySelector('#roomPage').innerHTML=pages>1?'<button data-page="-1" '+(page===0?'disabled':'')+' aria-label="'+tr('前の展示','Previous exhibits')+'">‹</button><span>'+(page+1)+' / '+pages+'</span><button data-page="1" '+(page===pages-1?'disabled':'')+' aria-label="'+tr('次の展示','Next exhibits')+'">›</button>':'<span>'+s.ids.length+' '+tr('展示','exhibits')+'</span>';
}
function rotate(step){sector=(sector+step+SECTORS.length)%SECTORS.length;page=0;renderRoom(step)}
function gameDetail(c){
 if(c.catalog){let rows=CATALOGS[c.catalog];return '<p>'+tr('ゲーム内の架空の学習資料。実際の参加者の個人情報や、開催中の回答・進捗は含まれません。','Fictional exercise data. No participant details, live progress or solutions are shown.')+'</p><div class="catalog-list">'+rows.map(r=>'<div>'+ (Array.isArray(r)?'<b>'+esc(r[0])+'</b><span>'+esc(r.slice(1).join(' · '))+'</span>':esc(r))+'</div>').join('')+'</div>'}
 if(c.mission)return photo(c.photo,true)+'<div class="action-note"><h3>'+tr('このミッションで学ぶこと','Learning goal')+'</h3><p>'+esc(pair(c.question))+'</p></div><p>'+esc(pair(c.detail))+'</p>';
 return '<div class="big-stat"><strong>'+c.quizCount+'</strong><span>'+tr('収録問題','questions available')+'</span></div><p>'+esc(pair(c.question))+'</p>';
}
function miniQuiz(c){
 const q=relatedQuestion(c,miniAttempt,lang);if(!q)return '';
 const v=localizeQuestion(q,lang),order=[0,1,2,3].map(i=>(i+q.id.charCodeAt(q.id.length-1)+miniAttempt)%4);
 return '<section class="mini-quiz"><small>DISCOVERY CHECK</small><h3>'+tr('発見した知識を試してみよう','Test your discovery')+'</h3>'+(v.untranslated?'<p>Japanese question · 日本語の問題</p>':'')+'<p>'+esc(plain(v.prompt))+'</p><div class="mini-choices">'+order.map(i=>'<button data-mini="'+i+'">'+esc(plain(v.choices[i]))+'</button>').join('')+'</div><div id="miniFeedback" role="status" aria-live="polite"></div></section>';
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
 if(c.chart==='downloads')return '<div class="big-stat"><strong>'+tr('約198万','≈1,980,000')+'</strong><span>'+tr('ダウンロード · 2026年11月末','downloads · end of November 2026')+'</span></div><p>'+tr('アールシーソリューションの公表値。訪日旅行者向けに開発されたアプリであり、日本に住む外国籍の人だけの数ではありません。','Reported by RC Solution. The app was designed for visitors; downloads are not limited to foreign residents in Japan.')+'</p><div class="action-note"><h3>'+tr('数字を読み間違えない','Read the number correctly')+'</h3><p>'+tr('この値はダウンロード回数で、人数、実利用者数、外国人住民の普及率とは異なります。在留外国人数との分母・対象・基準日が違うため割り算で利用率を求めることはできません。','Downloads are not unique people, active users or adoption among foreign residents. The population, denominator and date differ, so do not divide downloads by residents to claim an adoption rate.')+'</p></div><a class="official" target="_blank" rel="noopener noreferrer" href="'+sources.safetyTips.url+'">'+tr('公式アプリ案内・入手方法','Official app information and download options')+' ↗</a>';
 return '<div class="big-stat"><strong>15</strong><span>'+tr('言語版（14か国語）','language versions (14 languages)')+'</span><small>'+dates.app()+'</small></div><div class="language-chips detail">'+S.app.languageNames.map(n=>'<span>'+esc(n)+'</span>').join('')+'</div><p>'+tr('中国語は簡体字・繁体字を別々の言語版として数えています。','Simplified and Traditional Chinese are counted as separate versions.')+'</p><div class="action-note">'+tr('言語を選べることだけでなく、通知を受け取れる設定、理解できる伝え方、別の情報手段も確認しましょう。','Check not only language choice but notifications, understandable communication and backup sources.')+'</div>';
}
function show(id,trigger){
 const c=EXHIBITS.find(x=>x.id===id);if(!c)return;
 opener=trigger;activeExhibit=c;miniAttempt=0;body.innerHTML='<span class="category">'+esc(sectorLabel(c))+'</span><h2 id="detailTitle">'+esc(pair(c.title))+'</h2><p class="detail-question">'+esc(pair(c.question))+'</p>'+(c.catalog||c.mission||c.group==='library'?gameDetail(c):c.chart?dataDetail(c):infoDetail(c))+(c.chart==='stat'?statQuiz(c,lang):miniQuiz(c))+(c.sources?.length?'<section class="sources"><h3>'+tr('出典・もっと詳しく','Sources & further reading')+'</h3>'+(c.sources??[]).map(key=>'<a href="'+esc(sources[key].url)+'" target="_blank" rel="noopener noreferrer">'+esc(sources[key].name)+' ↗</a>').join('')+'</section>':'')+'<a class="official" href="./quiz.html?topic='+ (c.topic??(c.group==='town'?'town':'global'))+'">'+tr('関連テーマをクイズで学ぶ','Try the related quiz')+' →</a>';
 dialog.showModal();body.scrollTop=0;
 if(c.chartType==='line'){paintLine(c,lang,body);resizeObserver?.disconnect();resizeObserver=new ResizeObserver(()=>{const selected=body.querySelector('[data-point][aria-pressed=true]');paintLine(c,lang,body,selected?Number(selected.dataset.point):-1)});resizeObserver.observe(body.querySelector('.atlas-line'));}document.querySelector('#closeDetail').focus();
}
root.addEventListener('click',e=>{const mode=e.target.closest('[data-view]'),turn=e.target.closest('[data-turn]'),jump=e.target.closest('[data-sector]'),pg=e.target.closest('[data-page]'),f=e.target.closest('[data-filter]'),c=e.target.closest('[data-card]');if(e.target.closest('[data-stat-gallery]')){view='list';filter='data';query='';shell();root.querySelector('[data-filter=data]').focus()}else if(mode){view=mode.dataset.view;shell();root.querySelector('[data-view="'+view+'"]').focus()}else if(turn){rotate(Number(turn.dataset.turn));root.querySelector('.room-navigation [data-turn="'+turn.dataset.turn+'"]').focus()}else if(jump){const n=Number(jump.dataset.sector),step=n-sector;sector=n;page=0;renderRoom(step);root.querySelector('[data-sector="'+sector+'"]').focus()}else if(pg){page+=Number(pg.dataset.page);renderRoom()}else if(f){filter=f.dataset.filter;root.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));renderTiles()}else if(c)show(c.dataset.card,c)});
document.addEventListener('keydown',e=>{if(view!=='room'||dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,select'))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(e.key==='ArrowLeft'?-1:1)}});
let touchStart=null;
root.addEventListener('touchstart',e=>{if(view==='room'&&e.target.closest('#roomSpace')&&e.touches.length===1)touchStart=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
root.addEventListener('touchend',e=>{if(!touchStart)return;const x=e.changedTouches[0].clientX-touchStart[0],y=e.changedTouches[0].clientY-touchStart[1];touchStart=null;if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y)*1.4)rotate(x<0?1:-1)},{passive:true});
root.addEventListener('touchcancel',()=>{touchStart=null});
dialog.addEventListener('click',e=>{const b=e.target.closest('[data-mini]'),n=e.target.closest('[data-mini-next]');if(!activeExhibit)return;const point=e.target.closest('[data-point]'),answer=e.target.closest('[data-data-answer]');if(point){statSelect(activeExhibit,lang,body,Number(point.dataset.point));return}if(answer){checkStatQuiz(activeExhibit,lang,body,Number(answer.dataset.dataAnswer));return}if(n){miniAttempt++;dialog.querySelector('.mini-quiz').outerHTML=miniQuiz(activeExhibit);dialog.querySelector('[data-mini]').focus();return}if(!b||b.disabled)return;const q=relatedQuestion(activeExhibit,miniAttempt,lang),v=localizeQuestion(q,lang),ok=Number(b.dataset.mini)===q.correct;dialog.querySelectorAll('[data-mini]').forEach(x=>{x.disabled=true;x.classList.toggle('right',Number(x.dataset.mini)===q.correct);x.classList.toggle('wrong',x===b&&!ok)});dialog.querySelector('#miniFeedback').innerHTML='<h4 class="'+(ok?'correct':'learn')+'">'+(ok?tr('✓ 正解！','✓ Correct!'):tr('正解を確認しよう','Review the answer'))+'</h4><p>'+esc(plain(v.explanation))+'</p><button data-mini-next>'+tr('もう1問','Try another question')+' →</button>'});
root.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;renderTiles()}});
document.querySelector('#langToggle').addEventListener('click',()=>{lang=lang==='ja'?'en':'ja';try{localStorage.setItem('bq-atlas-lang',lang)}catch{}shell()});
document.querySelector('#closeDetail').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{resizeObserver?.disconnect();resizeObserver=null;if(opener?.isConnected)opener.focus();opener=null});
shell();
