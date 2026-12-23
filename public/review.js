import {reviewRoom,reviewRoles,reviewView,reviewApply,demoMission,jumpTo,stageNames} from './review-model.js?v=20261223m5';
const $=id=>document.getElementById(id),origin=location.origin,frames=['host','a','b'].map(id=>({id,element:$(id),role:id==='host'?'host':null,ready:false,nonce:null}));
let room=null,logs=[];const params=new URLSearchParams(location.search);const classicPack=params.get('pack')==='1'?1:0,classicWaves=params.get('waves')==='2'?2:1;
function log(s){logs.unshift(new Date().toLocaleTimeString()+' '+s);logs=logs.slice(0,80);$('log').textContent=logs.join('\n')}
function tell(frame,packet){if(frame.ready)frame.element.contentWindow?.postMessage({channel:'bq-review',nonce:frame.nonce,...packet},origin)}
function broadcast(){for(const f of frames){try{tell(f,{kind:'state',state:reviewView(room,f.role)})}catch(err){tell(f,{kind:'error',message:err.message})}}refresh()}
function refresh(){const names=stageNames(room);$('phase').textContent=room.status==='lobby'?'待機中':room.status==='running'?'MISSION '+String(room.stage+1).padStart(2,'0')+' · '+names[room.stage]:'振り返り';const all=reviewView(room,'host').missions.flat();$('status').textContent=all.filter(x=>x.done).length+' / '+all.length+' ミッション達成 · '+room.teams+'班 × '+room.size+'人';$('chapter').value=String(room.status==='lobby'?0:room.status==='running'?room.stage:names.length);$('demo').disabled=!['lobby','running'].includes(room.status);$('next').disabled=!['lobby','running'].includes(room.status);$('event').disabled=room.mode!=='shelter'||room.status!=='running'||room.shelter.some(t=>t.incidents?.[room.stage]);}
function loadFrame(f){f.ready=false;f.nonce=crypto.randomUUID();const url=new URL('./index.html',location.href);url.searchParams.set('review-frame','1');url.searchParams.set('frame',f.id);url.searchParams.set('nonce',f.nonce);f.element.src=url.href}
function reset(ask=false){
 if(ask&&room&&!confirm('このレビューの進行状況を消去して新しく開始しますか？'))return;
 const mode=$('mode').value;room=reviewRoom({teams:Number($('teams').value),size:Number($('size').value),mode:mode==='classic'?'classic':'shelter',hybrid:mode==='hybrid',scenarioMode:$('scenario').value,pack:classicPack,waves:classicWaves});logs=[];log('レビュー開始 · '+mode);
 const roles=reviewRoles(room).slice(1);for(const [i,id] of ['a','b'].entries()){$('role-'+id).replaceChildren(...roles.map(r=>new Option(r.label,r.id)));$('role-'+id).value=roles[i].id;frames.find(f=>f.id===id).role=roles[i].id}
 $('chapter').replaceChildren(...stageNames(room).map((n,i)=>new Option('M'+(i+1)+' '+n,String(i))),new Option('振り返り',String(stageNames(room).length)));
 frames.forEach(loadFrame);refresh();
}
function perform(fn,label){try{fn();log(label);broadcast()}catch(e){log('操作を拒否：'+e.message);broadcast();$('status').textContent=e.message}}
window.addEventListener('message',e=>{
 if(e.origin!==origin||e.data?.channel!=='bq-review'||!room)return;
 const f=frames.find(f=>f.element.contentWindow===e.source);if(!f||e.data.nonce!==f.nonce)return;
 if(e.data.kind==='ready'){f.ready=true;tell(f,{kind:'state',state:reviewView(room,f.role)});return}
 if(e.data.kind==='home'&&f.ready){if(confirm('リハーサルを終了してホームへ戻りますか？'))location.href=new URL('./index.html',location.href).href;return}
 if(e.data.kind!=='action'||!f.ready)return;
 try{const a=e.data.action;if(!a||typeof a.type!=='string'||JSON.stringify(a).length>4096)throw Error('無効な操作');reviewApply(room,f.role,a);log(f.role+' · '+a.type);broadcast()}
 catch(err){tell(f,{kind:'error',message:err.message});log(f.role+' · 拒否 '+err.message)}
});
$('reset').onclick=()=>reset(true);
$('mode').onchange=()=>{$('scenario').disabled=$('mode').value==='classic'};
for(const id of ['a','b']){$('role-'+id).onchange=()=>{const f=frames.find(f=>f.id===id);f.role=$('role-'+id).value;loadFrame(f)}}
document.querySelectorAll('[data-reload]').forEach(b=>b.onclick=()=>loadFrame(frames.find(f=>f.id===b.dataset.reload)));
$('layout').onchange=()=>{$('players').className='players '+$('layout').value;$('screens').classList.toggle('three',$('layout').value==='three')};
$('showhost').onchange=()=>{$('host-area').hidden=!$('showhost').checked;$('screens').classList.toggle('hide-host',!$('showhost').checked)};
$('demo').onclick=()=>perform(()=>demoMission(room),'デモ入力で現在の章を達成');
$('next').onclick=()=>perform(()=>{if(room.status==='lobby')reviewApply(room,'host',{type:'start'});else{const d=reviewView(room,'host').missions[room.stage].every(x=>x.done);if(!d&&!confirm('未解決の課題を引き継いで次へ進みますか？'))return;reviewApply(room,'host',{type:'next',confirm:true})}},'章を進行');
$('event').onclick=()=>perform(()=>reviewApply(room,'host',{type:'event'}),'突発イベント');
$('jump').onclick=()=>{const target=Number($('chapter').value);if(room.status!=='running'&&room.status!=='lobby'||room.stage>target){if(!confirm('前の章へ移動するため新しいレビューを作成します。よろしいですか？'))return;reset()}perform(()=>jumpTo(room,target),'章へデモ移動')};
$('copy').onclick=async()=>{const result=['BOSAI QUEST レビュー','章：'+$('phase').textContent,'設定：'+(room.mode==='shelter'?(room.hybrid?'紙カード':'デジタル')+' / '+room.scenarioMode:'従来版')+' / '+room.teams+'班×'+room.size+'人','参加者A：'+$('role-a').selectedOptions[0].text,'参加者B：'+$('role-b').selectedOptions[0].text,'場所：'+location.pathname,'メモ：'+$('note').value,'最近の操作：',...logs.slice(0,8)].join('\n');try{await navigator.clipboard.writeText(result);$('copy-status').textContent='コピーしました'}catch{$('note').value=result;$('note').select();$('copy-status').textContent='選択した内容をコピーしてください'}};

for(const [id,key,allowed] of [['mode','mode',['digital','hybrid','classic']],['scenario','scenario',['standard','varied','challenge']],['teams','teams',['2','3','4','5']],['size','size',['2','3','4','5','6']]]){const v=params.get(key);if(allowed.includes(v))$(id).value=v}
$('scenario').disabled=$('mode').value==='classic';
const small=window.innerWidth<700||(/iPhone|iPod|Android.*Mobile/i.test(navigator.userAgent||'')&&Math.min(screen.width,screen.height)<600);
if(small){document.querySelector('main').hidden=true;$('small-screen').showModal();$('small-screen').addEventListener('cancel',e=>{e.preventDefault();location.href='./index.html'})}else reset();
