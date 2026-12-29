// Data visualizations: actual values shown in accessible HTML alongside scaled charts.
const colors=['#56d9c2','#f3ba65','#79aaf6','#c8a2f2','#f09a94','#9cdb83','#e8d478','#8bc9e7'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const locale=lang=>lang==='ja'?'ja-JP':'en-US';
const label=(p,lang)=>p[lang==='ja'?0:1];
const rowLabel=(r,lang)=>r[lang==='ja'?0:1];
const fmt=(n,lang)=>Number(n).toLocaleString(locale(lang),{maximumFractionDigits:2});
const val=(c,n,lang)=>(c.approx?(lang==='ja'?'約':'≈ '):'')+fmt(n,lang)+(label(c.unit,lang)==='%'?'%':' '+label(c.unit,lang));
const limit=c=>c.max??(c.unit[0]==='%'?100:Math.max(...c.rows.map(r=>r[2])));
const total=c=>c.rows.reduce((a,r)=>a+r[2],0);
const sumFmt=(c,lang)=>val(c,total(c),lang);
const heading=(c,lang)=>c.chartType==='line'?c.rows.at(-1):c.rows.reduce((a,r)=>r[2]>a[2]?r:a);
const modeLabel=(c,lang)=>({line:['時系列','TIME SERIES'],bar:['比較','COMPARISON'],donut:['構成比','COMPOSITION']})[c.chartType][lang==='ja'?0:1];
const tr=(lang,ja,en)=>lang==='ja'?ja:en;
function ring(c){
 let done=0;
 const all=total(c);
 return 'conic-gradient('+c.rows.map((r,i)=>{const from=done;done+=r[2]/all*100;return colors[i%colors.length]+' '+from+'% '+done+'%'}).join(',')+')';
}
export function statPreview(c,lang){
 const r=heading(c,lang),maximum=limit(c),isDonut=c.chartType==='donut';
 const mini=isDonut?'<div class="stat-mini-ring" style="--wheel:'+ring(c)+'"><b>'+c.rows.length+'</b></div><div class="stat-mini-legend">'+c.rows.slice(0,3).map((r,i)=>'<span><i style="--swatch:'+colors[i]+'"></i>'+esc(rowLabel(r,lang))+'</span>').join('')+'</div>':c.chartType==='line'?'<div class="stat-mini-bars" aria-hidden="true">'+c.rows.map((r,i)=>'<i style="height:'+Math.max(.5,r[2]/maximum*100)+'%;--bar:'+colors[i===c.rows.length-1?1:0]+'"></i>').join('')+'</div>':'<div class="stat-mini-comparison">'+c.rows.slice(0,4).map((r,i)=>'<div><span>'+esc(rowLabel(r,lang))+'</span><i style="--ratio:'+r[2]/maximum*100+'%;--bar:'+colors[i%colors.length]+'"></i></div>').join('')+'</div>';
 return '<div class="stat-preview" data-zone="'+c.sector+'"><div class="stat-preview-top"><span>'+esc(modeLabel(c,lang))+'</span><small>'+esc(label(c.period,lang))+'</small></div><div class="stat-preview-main"><div><strong>'+esc(c.approx?(lang==='ja'?'約':'≈ '):'')+fmt(isDonut?total(c):r[2],lang)+'<small>'+esc(label(c.unit,lang))+'</small></strong><span>'+esc(isDonut?tr(lang,'合計','Total'):rowLabel(r,lang))+'</span></div><div class="stat-mini-graphic">'+mini+'</div></div></div>';
}
function barDetail(c,lang){
 return '<div class="detail-bars">'+c.rows.map((r,i)=>'<button class="detail-bar" data-point="'+i+'" style="--swatch:'+colors[i%colors.length]+'" aria-pressed="false"><span>'+esc(rowLabel(r,lang))+'</span><b>'+esc(val(c,r[2],lang))+'</b><span class="detail-track"><i style="width:'+r[2]/limit(c)*100+'%"></i></span></button>').join('')+'</div><div class="data-axis"><span>0</span><span>'+esc(val(c,limit(c),lang))+'</span></div>';
}
function donutDetail(c,lang){
 return '<div class="donut-detail"><div class="donut-chart" style="--wheel:'+ring(c)+'"><div><small>'+tr(lang,'合計','TOTAL')+'</small><strong>'+fmt(total(c),lang)+'</strong><span>'+esc(label(c.unit,lang))+'</span></div></div><div class="donut-legend">'+c.rows.map((r,i)=>'<button data-point="'+i+'" aria-pressed="false" style="--swatch:'+colors[i%colors.length]+'"><i></i><span>'+esc(rowLabel(r,lang))+'</span><b>'+fmt(r[2]/total(c)*100,lang)+'%</b></button>').join('')+'</div></div>';
}
function lineDetail(c,lang){
 return '<div class="line-canvas-wrap"><canvas class="atlas-line" aria-hidden="true"></canvas></div><div class="line-values">'+c.rows.map((r,i)=>'<button data-point="'+i+'" aria-pressed="false"><span>'+esc(rowLabel(r,lang))+'</span><b>'+fmt(r[2],lang)+'</b></button>').join('')+'</div>';
}
export function statDetail(c,lang){
 const r=heading(c,lang),isDonut=c.chartType==='donut',measure=label(c.unit,lang);
 return '<section class="data-hero" data-zone="'+c.sector+'"><div><span>'+esc(modeLabel(c,lang))+' · '+esc(label(c.period,lang))+'</span><strong>'+esc(isDonut?sumFmt(c,lang):val(c,r[2],lang))+'</strong><p>'+esc(isDonut?tr(lang,'内訳の合計','Total of displayed categories'):rowLabel(r,lang))+'</p></div><div class="data-hero-mark" aria-hidden="true">▥</div></section><section class="data-chart" data-zone="'+c.sector+'"><div class="data-chart-head"><h3>'+tr(lang,'グラフで比較','Compare the data')+'</h3><span>'+tr(lang,'単位：','Unit: ')+esc(measure)+'</span></div>'+(isDonut?donutDetail(c,lang):c.chartType==='line'?lineDetail(c,lang):barDetail(c,lang))+'<p class="data-point" aria-live="polite">'+tr(lang,'数値をタップすると詳しく表示します。','Select a value for details.')+'</p></section><section class="data-insight"><h3>'+tr(lang,'このデータから考える','What does this tell us?')+'</h3><p>'+esc(label(c.insight,lang))+'</p></section><details class="data-raw"><summary>'+tr(lang,'数値一覧・集計条件','Exact values & methodology')+'</summary><div class="table-scroll"><table><thead><tr><th scope="col">'+tr(lang,'項目','Item')+'</th><th scope="col">'+esc(measure)+'</th></tr></thead><tbody>'+c.rows.map(r=>'<tr><th scope="row">'+esc(rowLabel(r,lang))+'</th><td>'+esc(c.approx?tr(lang,'約','≈ '):'')+fmt(r[2],lang)+'</td></tr>').join('')+'</tbody></table></div></details><p class="data-note">'+esc(label(c.note,lang))+'</p>';
}
export function statSelect(c,lang,root,i){
 const r=c.rows[i];if(!r)return;
 root.querySelectorAll('[data-point]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.point)===i)));
 if(root.querySelector('.data-point'))root.querySelector('.data-point').textContent=rowLabel(r,lang)+'：'+val(c,r[2],lang)+(c.chartType==='donut'?' · '+fmt(r[2]/total(c)*100,lang)+'%':'');
 if(c.chartType==='line')paintLine(c,lang,root,i);
}
export function paintLine(c,lang,root,selected=-1){
 const canvas=root.querySelector('.atlas-line');if(!canvas)return;
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=w*dpr;canvas.height=h*dpr;
 const g=canvas.getContext('2d');if(!g)return;g.scale(dpr,dpr);
 const left=w<360?45:58,right=17,top=13,bottom=h-26,areaW=w-left-right,areaH=bottom-top;
 const max=limit(c),px=i=>left+(areaW*i/(c.rows.length-1)),py=v=>bottom-areaH*v/max;
 g.font='11px system-ui';g.textAlign='right';g.textBaseline='middle';
 for(let i=0;i<=4;i++){const v=max*i/4,y=py(v);g.strokeStyle='#375462';g.lineWidth=1;g.beginPath();g.moveTo(left,y);g.lineTo(w-right,y);g.stroke();g.fillStyle='#b5d0d8';g.fillText(fmt(Math.round(v*10)/10,lang),left-6,y)}
 const grad=g.createLinearGradient(0,top,0,bottom);grad.addColorStop(0,'#59dac36b');grad.addColorStop(1,'#59dac300');
 g.beginPath();g.moveTo(px(0),bottom);c.rows.forEach((r,i)=>g.lineTo(px(i),py(r[2])));g.lineTo(px(c.rows.length-1),bottom);g.closePath();g.fillStyle=grad;g.fill();
 g.beginPath();c.rows.forEach((r,i)=>i?g.lineTo(px(i),py(r[2])):g.moveTo(px(i),py(r[2])));g.strokeStyle='#75e4ce';g.lineWidth=3;g.stroke();
 c.rows.forEach((r,i)=>{g.beginPath();g.arc(px(i),py(r[2]),selected===i?6:4,0,2*Math.PI);g.fillStyle=selected===i?'#ffdc83':'#baf5e6';g.fill();if(i===0||i===c.rows.length-1||c.rows.length<=5||i%2===0){g.fillStyle='#b5d0d8';g.textAlign=i===0?'left':i===c.rows.length-1?'right':'center';g.fillText(rowLabel(r,lang),px(i),h-9)}});
}
export function statQuiz(c,lang){
 const order=c.rows.map((r,i)=>({r,i})).sort((a,b)=>b.r[2]-a.r[2]);const choices=[order[0],...order.slice(1,4)].sort((a,b)=>a.i-b.i);
 if(order[0].r[2]===order[1].r[2])return '';
 return '<section class="mini-quiz data-reading"><small>DATA CHECK</small><h3>'+tr(lang,'グラフ読み取りチャレンジ','Read the chart')+'</h3><p>'+tr(lang,'このグラフの中で、最も大きい数値はどの項目ですか？','Which item in this graph has the largest value?')+'</p><div class="mini-choices">'+choices.map(x=>'<button data-data-answer="'+x.i+'">'+esc(rowLabel(x.r,lang))+'</button>').join('')+'</div><div class="data-answer-feedback" role="status"></div></section>';
}
export function checkStatQuiz(c,lang,root,i){
 const max=Math.max(...c.rows.map(r=>r[2])),correct=c.rows[i]?.[2]===max;
 root.querySelectorAll('[data-data-answer]').forEach(b=>{b.disabled=true;b.classList.toggle('right',c.rows[Number(b.dataset.dataAnswer)][2]===max);b.classList.toggle('wrong',Number(b.dataset.dataAnswer)===i&&!correct)});
 root.querySelector('.data-answer-feedback').innerHTML='<h4 class="'+(correct?'correct':'learn')+'">'+tr(lang,correct?'✓ 正解！':'グラフを確認しよう',correct?'✓ Correct!':'Review the chart')+'</h4><p>'+esc(label(c.insight,lang))+'</p>';
}
