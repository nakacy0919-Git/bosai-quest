import {roleInteraction, COMMUNICATION_METHODS} from './shelter.js?v=20261227community';
// Local-only practice: these actions never mutate the live game state.
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels=['ゲームの考え方','支援カード','ピクトグラム','住民名簿','物資配布','避難所づくり'];
const headlines=['住民になりきって協力しよう','カードをつないで困りごとを解決','言葉が通じなくても伝わる絵を','仲間の情報を正確に残そう','必要な人に必要な物資を','全員が安心できる場所を考えよう'];
const why=['災害時には、人によって言葉・食事・健康などの必要な支援が異なります。自分の情報だけでなく、仲間の声を聞くことが大切です。','一人では解決できない困りごとがあります。仲間が持つ情報や技能を組み合わせ、必要な支援につなげます。','停電や多言語環境では、文字や言葉だけでは伝わらないことがあります。絵を描いて、相手に意味が伝わるか確かめます。','名前、必要な支援、食事などを記録して、支援漏れや思い込みを防ぎ、次の担当者へ引き継ぎます。','物資は限られています。名簿から一人ひとりの必要性を確認し、正しく届いたことまで確かめます。','住民の状態と設備の条件を合わせて考え、通路を確保しながら、本人が納得できる生活場所をつくります。'];
const steps=[
 ['下の「役割」を押して、今回の架空の住民を確認','仲間と困りごとや支援を伝え合う。実際の個人情報は使わない。'],
 ['「支援」からカードを見せる','困りごとに合うカードのQRを相手の「ミッション」で読み取る','必要な枚数がそろうと解決。全員で協力する。'],
 ['担当者は絵を描いて班に共有する','別の住民が「絵の意味を確認」を押し、伝わった意味を選ぶ'],
 ['仲間に聞き取り、名簿を入力','「本人確認を依頼」を押し、本人が内容を確かめる'],
 ['名簿で必要な物資を調べる','物資を選び、住民を選んで配布','本人が「受領確認」を押す'],
 ['住民名簿・物資資料と設備の条件を確認','住民・設備を選んで配置先を押す','条件を満たし、全員が自分の生活場所に合意する']
];
const sequences=[['role'],['show','scan','connect'],['draw','share','meaning'],['roster','need','request','confirm'],['supply','recipient','deliver','receive'],['resident','zone','facility','entrance','agree']];
export const LESSON_COUNT=labels.length;
const lessonSequence=(p,n=p.lesson)=>p.rolePlay&&n===1?['offer','method','accept','show','scan','connect']:p.rolePlay&&n===3?['roster','method','need','request','confirm']:sequences[n];
const nextInstructions={
 role:['自分の画面','下の「役割」を押し、架空の住民の状況と困りごとを確認。'],
 offer:['支援を渡す側','「支援」タブから、相手の困りごとに合うカードを選び「支援を提案」。'],
 method:['伝える側','相手が分かる伝え方を選択。練習では絵・短い言葉などの選択肢を押します。'],
 accept:['支援を受ける側','「ミッション」に届いた提案を読み、相手が伝えた内容を選びます。'],
 show:['支援を渡す側','「支援」タブでカードのQRを表示。相手に見せます。'],
 scan:['支援を受ける側','「ミッション」の支援QR読み取りを押す。カメラが使えない時はコード入力も可能。'],
 connect:['支援を受ける側','カードの内容を確認して接続。本編では必要枚数を集めます。'],
 draw:['絵を描く担当','指で絵を描くか、見本のボタンを押します。'],
 share:['絵を描く担当','「班に共有する」を押し、相手の画面に届けます。'],
 meaning:['別の住民','共有された絵を見て、意味を選択します。'],
 roster:['聞き取り担当','仲間に聞いて「聞き取り入力」を押します。'],
 need:['聞き取り担当','聞いた内容と同じ選択肢を名簿に入力。'],
 request:['聞き取り担当','本人確認を依頼。次は相手の端末です。'],
 confirm:['名簿の本人','自分の役割カードと名簿が一致しているか確認。'],
 supply:['配布担当','倉庫の毛布を選びます。'],
 recipient:['配布担当','確認済みの名簿から毛布が必要な人を選びます。'],
 deliver:['配布担当','配布を確定。次は受け取る人の端末です。'],
 receive:['受け取る本人','必要な物資と一致していることを確認し、受領。'],
 resident:['配置担当','資料を読んで、生活場所を考える住民を選びます。'],
 zone:['配置担当','住民が希望する区画（ここでは静養）をタップ。'],
 facility:['配置担当','次に設備を選び、建物の条件を確認します。'],
 entrance:['配置担当','受付を正面入口に近い区画に置きます。'],
 agree:['配置された本人','生活場所と必要物資が希望に合っていれば合意します。']
};
export function createPractice(lesson=0,single=false,rolePlay=false){return {lesson,step:0,done:[],single,rolePlay,note:'',strokes:[]}}
export function practiceAction(p,action){
 if(action==='back'){if(p.lesson>0&&!p.single){p.lesson--;p.step=p.done.includes(p.lesson)?lessonSequence(p).length:0;p.note='';p.strokes=[]}return true}
 if(action==='next'){if(!p.done.includes(p.lesson)||p.lesson===LESSON_COUNT-1||p.single)return false;p.lesson++;p.step=p.done.includes(p.lesson)?lessonSequence(p).length:0;p.note='';p.strokes=[];return true}
 if(action==='reset'){p.step=0;p.done=p.done.filter(n=>n!==p.lesson);p.strokes=[];p.note='';return true}
 if(p.done.includes(p.lesson))return false;
 const expected=lessonSequence(p)[p.step];
 if(expected!==action){p.note=action==='wrong'?'この選択肢は相手の状況や説明と一致しません。相手にもう一度確認しましょう。':'「いま行う操作」に従って、光っているボタンを押しましょう。';return false}
 if(action==='draw'&&!p.strokes.length)p.strokes=[[[112,20],[122,108],[198,108],[208,20],[112,20]],[[120,60],[140,55],[160,60],[180,55],[200,60]]];
 p.step++;p.note='';
 if(p.step===lessonSequence(p).length)p.done.push(p.lesson);
 return true;
}
export const practiceComplete=p=>p.done.length===LESSON_COUNT;
const b=(action,label,cls='',disabled=false)=>'<button type="button" class="practice-control '+cls+'" data-act="practice" data-choice="'+action+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
const sample=(label,body,cls='')=>'<div class="practice-sample '+cls+'"><small>'+label+'</small>'+body+'</div>';
const arrow='<span class="practice-arrow" aria-hidden="true">→</span>';
const hint=t=>'<p class="practice-prompt">'+t+'</p>';
function visual(p,state){
 const n=p.lesson,k=p.step,done=p.done.includes(n),enabled=a=>!done&&lessonSequence(p,n)[k]===a,btn=(a,l,c='')=>b(a,l,c,!enabled(a));
 if(n===0){const me=state.resident;return '<div class="practice-role">'+sample('参加登録名','<strong>'+E(state.actor.name||'参加者')+'</strong>')+arrow+sample('ゲーム内の役割', '<strong>'+(state.hybrid?'紙カードの住民':E(me?.name||'架空の住民'))+'</strong><p>'+ (state.hybrid?'配布された役割カードを確認':E(me?.language||'')+' · '+E(me?.age||'')+'歳')+'</p>','gold')+'</div>'+(k&&me&&!state.hybrid?sample('あなたの役割カード','<strong>'+E(me.name)+'</strong><p>'+E(me.message)+'</p><p>'+E(me.rule)+'</p><p>必要物資：'+E(me.need)+'</p>'+(p.rolePlay?'<p><b>今回の状況：</b>'+E(roleInteraction(me).situation)+'</p><p><b>行動条件：</b>'+E(roleInteraction(me).constraint)+'</p>':'')):'')+hint('本編では下のメニューから「役割」をいつでも確認できます。')+'<div class="practice-nav">'+btn('role','♙<br>役割','active')+'<span>▥<br>進捗</span><span>◆<br>ミッション</span><span>✚<br>支援</span></div>'}
 if(n===1&&p.rolePlay){return '<div class="practice-pair">'+sample('困りごと（練習）','<strong>詳しい日本語の案内が分からない</strong><div class="practice-slot">'+(done?'✓ 支援カード接続済み':'+ 支援カード')+'</div>')+arrow+sample('仲間の支援カード','<strong>絵や身振りで案内</strong>'+btn('offer','支援を提案','gold'))+'</div>'+sample('役割に合う伝え方を選ぶ','<div class="practice-choices">'+btn('method','絵・大きな図','outline')+b('wrong','詳しい日本語で会話','outline',!enabled('method'))+'</div>')+sample('相手の画面：説明の意味を確認','<div class="practice-choices">'+btn('accept','絵で案内','outline')+b('wrong','毛布を配布','outline',!enabled('accept'))+'</div>')+hint(k<3?'相手が理解確認すると、QRが使えるようになります。':'理解確認済み。仲間のQRを接続しよう。')+(k>=4?'<div class="practice-qr" aria-label="練習用QRイメージ">▦</div>':'')+btn('show',state.hybrid?'紙のQRを見せる':'QRを表示','gold')+btn('scan','▣ 支援QRを読み取る（練習）','primary')+btn('connect','内容を確認して接続','gold')+'<small>練習ではカメラを使いません。実際のカード接続は本編で行います。</small>'}
 if(n===1){return '<div class="practice-pair">'+sample('困りごと（練習）','<strong>日本語の案内が読めない</strong><div class="practice-slot">'+(k>=3?'✓ 支援カード接続済み':'+ 支援カード')+'</div>')+arrow+sample('仲間の支援カード','<strong>絵や身振りで案内</strong>'+(k>=1?'<div class="practice-qr" aria-label="練習用QRイメージ">▦</div>':'')+btn('show',state.hybrid?'紙カードのQRを見る':'支援 → QRを表示','outline'))+'</div>'+hint(k===0?'まず仲間が持つ支援カードを見てみよう。':k===1?'困りごとを持つ側のミッション画面からQRを読み取ろう。':'支援の内容を確認して接続しよう。')+btn('scan','▣ 支援QRを読み取る（練習）','primary')+btn('connect','内容を確認して接続','gold')+'<small>練習ではカメラを使いません。本編では仲間のQRを読み取るか、コードを入力します。</small>'}
 if(n===2){return sample('練習のお題：飲料水','<canvas class="practice-canvas" width="320" height="130" aria-label="指で水を表す絵を描く"></canvas>'+hint(state.hybrid?'本編では紙に描きます。ここでは画面で練習できます。':'絵を指で描いてみよう。')+btn('draw','見本の絵で練習する','outline')+btn('share',state.hybrid?'紙の絵を見せた':'班に共有する','primary'))+sample('仲間の画面：絵の意味を確認', (k>=2?'<canvas class="practice-canvas practice-canvas-preview" width="320" height="130" aria-label="共有された絵の見本"></canvas>':'<small>絵を共有すると、ここに仲間が見る絵が表示されます。</small>')+'<div class="practice-choices">'+btn('meaning','飲料水','outline')+b('wrong','受付','outline',!enabled('meaning'))+b('wrong','充電場所','outline',!enabled('meaning'))+'</div>')}
 if(n===3){return '<div class="practice-pair">'+sample('仲間に質問','<strong>「必要な物資は？」</strong><p>「毛布が必要です」</p>')+arrow+sample('住民名簿（練習）','<b>必要物資</b><div class="practice-slot">'+(k>=(p.rolePlay?3:2)?'毛布':'未入力')+'</div>')+'</div>'+btn('roster','聞き取り入力','outline')+(p.rolePlay?btn('method','短い言葉と指差しで確認','outline'):'')+'<div class="practice-choices">'+btn('need','毛布','outline')+b('wrong','充電器','outline',!enabled('need'))+'</div>'+btn('request','本人確認を依頼','primary')+btn('confirm','本人確認：内容が合っています','gold')}
 if(n===4){return '<div class="practice-pair">'+sample('在庫','<strong>毛布</strong><p>在庫：'+(k>=3?'1':'2')+'個</p>'+btn('supply','毛布を選ぶ','outline'))+arrow+sample('住民名簿','<strong>毛布が必要な住民</strong>'+btn('recipient','この住民を選ぶ','outline'))+'</div>'+btn('deliver','配布する','primary')+btn('receive','本人：受領確認','gold')+hint('物資を渡す側と受け取る側、それぞれの確認が必要です。自分の物資は仲間に届けてもらいます。')}
 return sample('住民名簿・物資資料','<strong>静かな場所で休みたい住民</strong><p>配布物資：確認済み</p>'+btn('resident','住民を選ぶ','outline'))+'<div class="practice-floor"><div class="practice-room">'+btn('entrance',k>=4?'✓ 受付':'入口側','outline')+'</div><div class="practice-aisle">通路<br>配置不可</div><div class="practice-room quiet">'+btn('zone',k>=2?'✓ 住民配置済み':'静養','outline')+'</div></div>'+btn('facility','設備：受付を選ぶ','outline')+btn('agree','自分の生活場所に合意する','primary')+hint('通路には置けません。本編では自分の場所を仲間に配置してもらい、6種類の設備・案内・物資と全員の合意を確認します。')
}
export function renderPractice(p,state,{replay=false}={}){
 const n=p.lesson,done=p.done.includes(n),last=n===LESSON_COUNT-1,seq=lessonSequence(p),next=nextInstructions[seq[p.step]];
 const current=done?'<div class="practice-next-step complete" role="status"><b>✓ この練習はクリア！</b><span>下のボタンから次へ進めます。</span></div>':'<div class="practice-next-step" role="status"><small>いま行う操作 '+(p.step+1)+' / '+seq.length+' · '+E(next?.[0])+'</small><b>'+E(next?.[1])+'</b><div class="practice-action-meter">'+seq.map((_,i)=>'<i class="'+(i<p.step?'done':i===p.step?'active':'')+'"></i>').join('')+'</div>'+(p.note?'<span>'+E(p.note)+'</span>':'')+'</div>';
 return '<section class="practice-shell '+(replay?'practice-replay':'')+'"><header class="practice-heading"><div><span class="practice-kicker">'+(replay?'いつでも確認できる操作練習':'本編前 · 制限時間なし')+'</span><h2>'+E(headlines[n])+'</h2></div><span class="practice-count">'+(n+1)+' / '+LESSON_COUNT+'</span></header><div class="practice-progress" aria-label="練習の進捗">'+labels.map((l,i)=>'<span class="'+(i===n?'current':p.done.includes(i)?'done':'')+'" title="'+E(l)+'">'+(i===0?'導入':'M'+i)+'</span>').join('')+'</div>'+current+'<div class="practice-content s-scroll"><section class="practice-purpose"><b>なぜ行うの？</b><p>'+E(why[n])+'</p></section><details class="practice-instructions"><summary>操作の全体像を見る</summary><ol>'+(p.rolePlay&&n===1?['仲間の困りごとを役割の伝え方で確認','支援を提案して相手が意味を選ぶ','理解確認後にQRを接続']:p.rolePlay&&n===3?['相手の行動条件に合う方法で聞き取る','必要な情報を入力して本人確認']:steps[n]).map(s=>'<li>'+E(s)+'</li>').join('')+'</ol></details><section class="practice-demo"><div class="practice-demo-label"><b>画面を押して体験しよう</b><span>練習用</span></div>'+visual(p,state)+'</section><div class="practice-feedback" role="status">'+(done?'✓ 練習クリア！':E(p.note||'光っているボタンを順番に押してみよう。'))+'</div><small class="practice-disclaimer">練習用のデータです。本編の記録には反映されません。</small></div><footer class="practice-footer">'+(replay?b('close','閉じる','outline'):b('back','‹ 戻る','outline',n===0))+ (replay&&p.single?b('reset','もう一度練習','gold'):done&&last?b(replay?'close':'ready',replay?'練習を終了':'準備完了 ✓','primary',!replay&&!practiceComplete(p)):b('next','次の説明へ ›','primary',!done))+'</footer></section>'
}
export function renderBriefing(state,p){
 const keys=state.tutorialReady||[],total=state.hybrid?state.teams:state.teams*state.size,ready=keys.length;
 if(!state.actor.host){const own=state.hybrid?state.actor.team:state.actor.seat;if(keys.includes(own))return '<section class="practice-wait s-panel"><span class="join-icon">✓</span><h2>準備完了！</h2><p>全員の練習が終わるまで待ちましょう。</p><strong>'+ready+' / '+total+' '+(state.hybrid?'チーム':'人')+'</strong><progress max="'+total+'" value="'+ready+'"></progress><p>先生が本編を開始すると、ミッションと制限時間が始まります。</p>'+b('replay','もう一度操作練習を見る','outline')+'</section>';return renderPractice(p,state)}
 return '<section class="briefing-host s-scroll"><header class="briefing-intro s-panel"><div><span class="practice-kicker">ゲーム開始前 · 操作練習</span><h2>全員が操作できるようになってから出発</h2><p>参加者の端末に6つの体験ガイドを表示しています。先生はまだ操作に不安のある人をサポートしてください。</p></div><strong>'+ready+' / '+total+' <small>'+ (state.hybrid?'チーム':'人')+' 準備完了</small></strong><progress max="'+total+'" value="'+ready+'"></progress></header><div class="briefing-team-grid">'+Array.from({length:state.teams},(_,t)=>{const seats=state.players.filter(p=>p.team===t||Math.floor(p.seat/state.size)===t),count=state.hybrid?Number(keys.includes(t)):seats.filter(p=>keys.includes(p.seat)).length;return '<article class="s-panel"><div class="statusrow"><h3>TEAM '+String.fromCharCode(65+t)+'</h3><b>'+count+' / '+(state.hybrid?1:state.size)+'</b></div>'+(state.hybrid?'<p>'+(count?'✓ 準備完了':'練習中')+'</p>':seats.map(p=>'<div class="briefing-person"><span>'+E(p.name)+'</span><b class="'+(keys.includes(p.seat)?'done':'')+'">'+(keys.includes(p.seat)?'✓ 完了':'練習中')+'</b></div>').join(''))+'</article>'}).join('')+'</div><div class="briefing-actions s-panel"><p><b>本編の時計はまだ止まっています。</b> 全員の準備ができたら開始してください。</p>'+b('replay','参加者向け操作ガイドを見る','outline')+'<button class="primary" data-act="startMissions" '+(ready===total?'':'disabled')+'>全員準備完了・本編を開始</button>'+(ready!==total?'<button class="outline" data-act="startMissions" data-force="1">未完了の参加者がいる状態で開始…</button>':'')+'</div></section>'
}
// Practice canvas is isolated; strokes persist across state broadcasts.
export function bindPracticeCanvas(root,p,onDone){
 const canvases=[...root.querySelectorAll('.practice-canvas')];const c=canvases[0];if(!c||!p)return;
 function paint(){for(const canvas of canvases){const ctx=canvas.getContext('2d');if(!ctx)continue;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#245a4b';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';for(const line of p.strokes){ctx.beginPath();line.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));if(line.length===1)ctx.lineTo(line[0][0]+1,line[0][1]+1);ctx.stroke()}}}
 paint();if(p.lesson!==2||p.step>1||p.done.includes(2))return;
 let pointer=null;const point=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)/r.width*c.width,(e.clientY-r.top)/r.height*c.height]};
 c.addEventListener('pointerdown',e=>{if(pointer!==null||e.button!==0)return;e.preventDefault();pointer=e.pointerId;c.setPointerCapture?.(pointer);p.strokes.push([point(e)]);paint()});
 c.addEventListener('pointermove',e=>{if(e.pointerId===pointer){p.strokes.at(-1).push(point(e));paint()}});
 const finish=e=>{if(e.pointerId===pointer){pointer=null;if(p.step===0)onDone()}};c.addEventListener('pointerup',finish);c.addEventListener('pointercancel',finish)
}
