// Original fictional training scenario; no real participant medical data.
export const SHELTER_STAGES=[
 {name:'町内の仲間を探せ',en:'FIND YOUR NEIGHBORS',time:'発災直後',minutes:5,scene:0,brief:'自分の困りごとに必要な支援カードを仲間から集め、QRでつなげよう。'},
 {name:'ピクトグラムを作れ',en:'DRAW TO CONNECT',time:'発災後1時間',minutes:8,scene:4,brief:'言葉を使わずに案内を描き、別の住民に意味が伝わるか確かめる。'},
 {name:'住民の情報を集めろ',en:'KNOW YOUR COMMUNITY',time:'発災後3時間',minutes:7,scene:1,brief:'相手の話を聞いて架空の名簿に入力し、本人に確認してもらう。'},
 {name:'必要な物資を届けろ',en:'SHARE THE SUPPLIES',time:'発災後6時間',minutes:8,scene:3,brief:'確認した名簿をもとに、限られた物資を公平に配布する。'},
 {name:'誰も取り残さない避難所をつくれ',en:'BUILD A SHELTER',time:'発災後24〜72時間',minutes:7,scene:2,brief:'通路を確保し、住民の希望を聞いて生活場所と設備を配置する。'}
];
// Story and event text describe fictional exercise conditions, not emergency instructions.
export const STORY=[
 {heading:'その朝、街が変わった。',text:'突然、地面が激しく揺れた。家屋は傷つき、道路にはがれきが散らばっている。集まった住民の中には、言葉が通じず困っている人もいる。まず、互いの状況を知ることから始めよう。',goal:'住民本人が、必要な枚数の支援カードを異なる仲間から集めてQRで接続する。全員の困りごとの支援方針が成立するとクリア。',guide:'困りごとを伝え、仲間が持つ支援カードの内容を相談する。本人が適切なQRをすべて読み取ると1件解決。実際の物資配布はミッション4で行う。'},
 {heading:'言葉が通じなくても、伝えられる。',text:'避難所には、異なる言語を使う住民が集まっている。案内を読めない人にも、必要な情報を届けたい。',goal:'文字に頼らない案内を描き、別の住民に意味を確認してもらおう。',guide:'絵の上手さを評価しない。相手が何を読み取ったか、分からなかった点を聞く。'},
 {heading:'一人ひとりの事情を知る。',text:'受付が始まった。全員に同じ支援が必要とは限らない。見た目からは分からない希望もある。',goal:'架空の名簿を作成し、それぞれの本人確認を受けよう。',guide:'架空情報のみ扱う。本人の確認を取る意味、情報の共有範囲を話し合う。'},
 {heading:'届いた物資は、限られている。',text:'倉庫には数種類の備蓄が届いた。でも、人数分すべてがそろっているわけではない。',goal:'必要なものを届け、不足時は支援窓口に相談しよう。',guide:'同じ物資を全員に配ることと、必要に応じて配ることの違いを問いかける。受領確認まで行う。'},
 {heading:'ここが、みんなの生活の場になる。',text:'避難生活は続く。通路、生活場所、案内、相談先を考え、安心して過ごせる空間を一緒に作りたい。',goal:'配置を相談し、住民自身の合意を得て避難所を完成させよう。',guide:'住民の希望と他の人の事情を調整させる。マップは訓練用の簡略図で、実際の施設基準ではない。'}
];
export const INCIDENTS=[
 {id:'aftershock',title:'余震が発生',icon:'≋',text:'訓練シナリオ：余震のあと、連絡が取れているか再確認することになった。',task:'全員の安否確認後、異なる2人が話し合いの確認を記録する。'},
 {id:'outage',title:'掲示が見えない',icon:'ϟ',text:'訓練シナリオ：停電により、これまでとは異なる案内が必要になった。',task:'追加のピクトグラムを1枚作成し、別の住民が意味を確認する。'},
 {id:'roster-review',title:'名簿の再確認依頼',icon:'▤',text:'訓練シナリオ：受付の混雑で、1人分の情報を再確認する必要が生じた。',task:'指定住民の名簿を本人が確認し、別の住民が照合する。'},
 {id:'delivery-delay',title:'物資の到着が遅れる',icon:'▣',text:'訓練シナリオ：予定していた追加物資がすぐには届かない。',task:'不足した必要物資を支援窓口へ要請する。全員配布済みの場合は在庫の再確認を2人で行う。'},
 {id:'arrival',title:'追加避難者から相談',icon:'⌂',text:'訓練シナリオ：新しい避難者が到着した。案内と受付が分かりにくいと相談があった。',task:'確認済みのピクトグラムを活用し、受付を入口側に配置して対応する。'}
];
export const incidentFor=(team,stage)=>team.incidents?.[stage];
export const RESIDENTS=[
 {name:'サンギタ',age:'28',language:'ネパール語',family:'ひとり',health:'特になし',diet:'肉を避けたい',need:'保存食（食事条件対応）',skill:'ネパール語の案内',rule:'日本語は「はい・いいえ・どこ・ありがとう」のみ。指差し・絵を使える。',message:'मलाई मासु नभएको खाना चाहिन्छ। म नेपाली भाषामा मद्दत गर्न सक्छु।',zone:'共用'},
 {name:'佐藤',age:'76',language:'日本語',family:'ひとり',health:'休息が必要',diet:'特になし',need:'毛布',skill:'地域の地図を知っている',rule:'ゆっくり話し、他の住民に地域情報を共有する。',message:'休息できる場所と毛布が欲しい。町の道なら案内できる。',zone:'静養'},
 {name:'ルイス',age:'33',language:'ポルトガル語',family:'乳児と一緒',health:'特になし',diet:'特になし',need:'おむつ',skill:'物資整理',rule:'日本語は短い単語とジェスチャーで伝える。',message:'Preciso de fraldas. Posso ajudar a organizar os suprimentos.',zone:'家族'},
 {name:'田中',age:'42',language:'日本語',family:'ひとり',health:'移動経路への配慮',diet:'特になし',need:'段ボールベッド',skill:'受付・記録',rule:'移動に必要な配慮を伝える。障がいそのものは演じない。',message:'通路を広くしてほしい。受付の記録を手伝える。',zone:'入口側'},
 {name:'アミナ',age:'24',language:'英語',family:'ひとり',health:'特になし',diet:'食材の確認が必要',need:'保存食（食事条件対応）',skill:'英語の案内',rule:'英語・短い日本語・絵で意思疎通する。',message:'I need to check the ingredients. I can help with English signs.',zone:'共用'},
 {name:'鈴木',age:'30',language:'日本語',family:'家族と一緒',health:'プライバシーへの配慮',diet:'特になし',need:'パーティション',skill:'掲示物づくり',rule:'安心して相談できる環境について話す。',message:'目隠しのある場所があると安心。掲示物を作れる。',zone:'静養'},
 {name:'伊藤',age:'19',language:'日本語',family:'ひとり',health:'特になし',diet:'特になし',need:'飲料水',skill:'スマートフォンの操作',rule:'初めて参加した人に分かりやすく説明する。',message:'水が欲しいです。スマートフォンの操作なら手伝えます。',zone:'共用'},
 {name:'リン',age:'35',language:'ベトナム語',family:'乳児と一緒',health:'特になし',diet:'特になし',need:'おむつ',skill:'ベトナム語の案内',rule:'短い日本語と身振りで伝える。',message:'Tôi cần tã cho em bé. Tôi có thể giúp dịch tiếng Việt.',zone:'家族'},
 {name:'山本',age:'68',language:'日本語',family:'家族と一緒',health:'休息が必要',diet:'特になし',need:'段ボールベッド',skill:'近所の人を知っている',rule:'必要な休息と自分ができることを伝える。',message:'横になれる場所が必要です。近所の人のことなら分かります。',zone:'静養'},
 {name:'マルコ',age:'45',language:'英語',family:'ひとり',health:'特になし',diet:'食材の確認が必要',need:'保存食（食事条件対応）',skill:'物資の仕分け',rule:'英語と短い日本語を使い、食材を確認する。',message:'I need to check the food ingredients. I can sort supplies.',zone:'共用'},
 {name:'小林',age:'37',language:'日本語',family:'家族と一緒',health:'プライバシーへの配慮',diet:'特になし',need:'パーティション',skill:'掲示物づくり',rule:'希望する環境を伝えて、案内づくりにも参加する。',message:'家族で落ち着ける場所を相談したい。案内表示を作れます。',zone:'家族'},
 {name:'マリア',age:'22',language:'ポルトガル語',family:'ひとり',health:'休息が必要',diet:'特になし',need:'毛布',skill:'ポルトガル語の案内',rule:'短い日本語とポルトガル語、絵で話す。',message:'Preciso de um cobertor. Posso ajudar com avisos em português.',zone:'静養'}
];
export const SCENARIO_MODES={standard:'標準｜固定シナリオ',varied:'変化｜住民・在庫・イベントを抽選',challenge:'応用｜物資不足が多い'};
const ALTERNATE=[
 {title:'連絡の行き違い',text:'訓練シナリオ：集合場所が変わり、連絡が届かない住民がいます。'},
 {title:'新しい案内が必要',text:'訓練シナリオ：案内の場所が変わり、新しい絵による表示が必要です。'},
 {title:'受付記録の更新',text:'訓練シナリオ：受付担当が交代したため、記録の確認を依頼されました。'},
 {title:'備蓄の再配分',text:'訓練シナリオ：別の場所にも物資が必要となり、予定の在庫が変更されました。'},
 {title:'受付の場所が分からない',text:'訓練シナリオ：初めて来た住民から、受付への案内を頼まれました。'}
];
export const incidentDefinition=(stage,variant=0)=>variant===1?{...INCIDENTS[stage],...ALTERNATE[stage],id:INCIDENTS[stage].id+'-alternate'}:INCIDENTS[stage];
const rand=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n;
const shuffled=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
export const ROSTER_FIELDS=['name','age','language','family','health','diet','need','skill'];
export const FIELD_NAMES={name:'架空の名前',age:'年齢',language:'使用言語',family:'家族構成',health:'健康・支援',diet:'食事条件',need:'必要物資',skill:'提供できる技能'};
export const PICTOS=['トイレ','飲料水','食事配布','救護・相談','充電場所','受付'];
export const STOCK={'飲料水':3,'保存食（食事条件対応）':1,'毛布':1,'おむつ':1,'段ボールベッド':1,'パーティション':1};
export const ZONES=['入口側','共用','通路','家族','通路','静養','共用','通路','救護・相談','静養','家族','通路'];
export const ZONE_CAPACITY=[2,3,0,3,0,3,3,0,0,3,3,0];
export const FACILITIES=['受付','トイレ','飲料水','食事配布','救護・相談','充電場所'];
const check=(condition,message)=>{if(!condition)throw Error(message)};
const clone=x=>JSON.parse(JSON.stringify(x));
const own=(room,team,seat)=>Number.isInteger(seat)&&Math.floor(seat/room.size)===team;
export const residentAt=(room,seat)=>{const team=room.shelter?.find(t=>t.team===Math.floor(seat/room.size));return RESIDENTS[team?.roles?.[seat%room.size]??seat%room.size]};
const member=(seat,room)=>residentAt(room,seat);
const linkAlphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const peerCode=(room,seat)=>room.shelter[Math.floor(seat/room.size)]?.peerCodes?.[seat%room.size];
function generatePeerCodes(room){const used=new Set();for(const t of room.shelter){t.peerCodes=Array.from({length:room.size},()=>{let code;do{code='BQ'+Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>linkAlphabet[x%linkAlphabet.length]).join('')}while(used.has(code));used.add(code);return code})}}
// Each case needs a combination of complementary support actions; each is
// assigned to a different other resident. These are fictional planning tasks.
const SUPPORT_PLANS={
 '保存食（食事条件対応）':{problem:'食べられる非常食が分からず、食事条件を伝えられない。',steps:[['食事条件の聞き取り','本人が避けたい食材を、言葉や絵で確認する。'],['食材表示と配布係の確認','食材表示を本人と確認し、条件に合う食品を配布担当へ相談する。'],['伝わる案内','本人の使用言語・絵などで配布場所と受け取り方を伝える。']]},
 '毛布':{problem:'疲れて休みたいが、毛布と落ち着ける場所が見つからない。',steps:[['休める場所の調整','本人の希望を聞き、静かに休める場所を一緒に探す。'],['毛布の支援要請','在庫を確認できる担当者に、本人の必要な物資を伝える。'],['見守りと案内','本人が安心して相談できるよう、受付や相談先を伝える。']]},
 'おむつ':{problem:'乳児の世話に必要なおむつが見つからず、相談先が分からない。',steps:[['乳児用品の聞き取り','必要な用品とサイズについて本人に確認する。'],['乳児用品の支援要請','物資担当に不足を伝え、受け取り方法を確認する。'],['家族への配慮','家族が安心して世話や相談ができる場所を一緒に探す。']]},
 '段ボールベッド':{problem:'床での生活や移動に負担があり、休む設備を必要としている。',steps:[['移動・休息の希望確認','本人がどのような場所や設備を希望するかを聞く。'],['休息設備の支援要請','段ボールベッドの必要性を受付・物資担当に伝える。'],['移動経路の確認','本人と通行しやすい経路や相談先を確認する。']]},
 'パーティション':{problem:'人の目が気になり、落ち着いて生活や相談ができない。',steps:[['プライバシーの聞き取り','本人が安心して話せる環境と希望を確認する。'],['間仕切りの支援要請','設備担当にパーティションの必要性を伝える。'],['生活場所の調整','他の住民と相談し、通路を妨げない場所を検討する。']]},
 '飲料水':{problem:'飲料水が必要だが、配布場所と受け取り方が分からない。',steps:[['飲料水の必要確認','本人に何が必要か、どのように受け取りたいかを聞く。'],['配布場所の案内','配布担当に確認し、本人が分かる方法で案内する。'],['受け取りの配慮','並ぶ方法や持ち運びに配慮が必要か本人と相談する。']]}
};
function buildSupportCases(room){
 const used=new Set(room.shelter.flatMap(t=>t.peerCodes||[]));
 const newCode=()=>{let code;do{code='BQ'+Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>linkAlphabet[x%linkAlphabet.length]).join('')}while(used.has(code));used.add(code);return code};
 for(const t of room.shelter){t.supportCases=[];t.supportCards=[];const base=t.team*room.size;
 for(let i=0;i<room.size;i++){const seat=base+i,p=member(seat,room),plan=SUPPORT_PLANS[p.need],required=Math.min(room.size-1,room.size===3?2:(i%2===0?3:2));
  const cue=p.language+'・'+p.need+'・'+p.name;
  t.supportCases.push({seat,name:p.name,problem:plan.problem,need:p.need,skill:p.skill,required,linked:[],resolved:false});
  for(let j=0;j<required;j++){const [title,detail]=room.size===2?[plan.steps[0][0]+"・支援の相談",plan.steps.map(step=>step[1]).join("／")]:plan.steps[j];t.supportCards.push({id:'support-'+seat+'-'+j,owner:base+(i+j+1)%room.size,target:seat,code:room.hybrid&&room.scenarioMode==='standard'?'BQH'+linkAlphabet[room.size]+linkAlphabet[t.team]+linkAlphabet[i]+linkAlphabet[j]+'AAA':newCode(),cue,title,detail,used:false})}
 }}
}
export function makeShelter(room,scenarioMode='standard'){
 check(Object.hasOwn(SCENARIO_MODES,scenarioMode),'シナリオ設定が不正です');room.scenarioMode=scenarioMode;room.eventVariants=Array.from({length:5},()=>scenarioMode==='standard'?0:rand(2));
 room.mode='shelter';room.pauseAt=null;room.extraSeconds=0;room.shelter=Array.from({length:room.teams},(_,team)=>({team,seen:{},picto:[{label:PICTOS[team%6],owner:team*room.size,strokes:null,verifiedBy:null},{label:PICTOS[(team+2)%6],owner:team*room.size+1,strokes:null,verifiedBy:null}],roster:{},stock:{...STOCK},allocations:[],requests:{},placements:{},facilities:{},agreements:{},event:null,eventResolved:false,incidents:{}}));
 if(scenarioMode!=='standard')for(const t of room.shelter){t.roles=shuffled(RESIDENTS.map((_,i)=>i)).slice(0,room.size);const labels=shuffled(PICTOS);t.picto.forEach((p,i)=>p.label=labels[i]);for(const item of Object.keys(STOCK)){const demand=t.roles.filter(i=>RESIDENTS[i].need===item).length;t.stock[item]=scenarioMode==='challenge'?Math.max(0,demand-1-rand(2)):Math.max(0,demand+rand(3)-1)} }
 generatePeerCodes(room);buildSupportCases(room);
 return room;
}
export function shelterProgress(room,t,s){
 const team=room.shelter[t],size=room.size;
 const n=[Object.keys(team.seen).length,team.picto.filter(p=>p.verifiedBy!==null).length,Object.values(team.roster).filter(r=>r.confirmed).length,Array.from({length:size},(_,i)=>i+t*size).filter(seat=>team.allocations.some(a=>a.seat===seat&&a.item===member(seat,room).need&&a.confirmed)).length,Object.keys(team.agreements).length+(Object.keys(team.facilities).length>=2?1:0)+(team.event&&team.eventResolved?1:0)];
 const incident=incidentFor(team,s),extra=incident&&s!==1?1:0,handled=extra&&incident.resolved?1:0;
 const required=[size,team.picto.length,size,size,size+1+(team.event?1:0)][s]+extra;
 const connected=n[s]+handled;
 return {stage:s,mission:t,team:t,title:SHELTER_STAGES[s].name,connected,required,ready:connected===required,done:connected===required};
}
const record=(room,actor,text,kind='info')=>{room.log.unshift({text:'TEAM '+String.fromCharCode(65+actor.team)+'｜'+text,kind,at:Date.now()});room.log=room.log.slice(0,80)};
const available=(team,item)=>team.stock[item]-team.allocations.filter(x=>x.item===item).length;
function launchIncident(room){
 const phase=room.stage,variant=room.eventVariants?.[phase]??0,def=incidentDefinition(phase,variant);
 check(!room.shelter.some(t=>incidentFor(t,phase)),'このミッションの突発イベントは発生済みです');
 for(const team of room.shelter){
  team.incidents??={};
  const e={id:def.id,variant,stage:phase,resolved:false,confirmations:[],at:Date.now()};
  if(phase===1){const unused=PICTOS.filter(x=>!team.picto.some(p=>p.label===x));const label=room.scenarioMode&&room.scenarioMode!=='standard'?unused[rand(unused.length)]:unused[0];e.index=team.picto.length;team.picto.push({label,owner:team.team*room.size+(2%room.size),strokes:null,verifiedBy:null})}
  if(phase===2){e.target=team.team*room.size+(room.scenarioMode&&room.scenarioMode!=='standard'?rand(room.size):(team.team+1)%room.size);if(team.roster[e.target])team.roster[e.target].confirmed=false}
  if(phase===3){const pending=Array.from({length:room.size},(_,i)=>team.team*room.size+i).filter(seat=>!team.allocations.some(a=>a.seat===seat&&a.item===member(seat,room).need));if(pending.length){e.item=member(pending[0],room).need;e.withheld=available(team,e.item);team.stock[e.item]-=e.withheld}}
  team.incidents[phase]=e;
  record(room,{team:team.team},'突発イベント：'+def.title,'event');
 }
}
function resolveIncident(room,actor,team,phase,a){
 const e=incidentFor(team,phase);
 if(!e){check(phase===4&&team.event&&team.picto.some(p=>p.verifiedBy!==null)&&Object.hasOwn(team.facilities,'受付'),'案内と受付を確認してください');team.eventResolved=true;record(room,actor,'追加課題の対応を確認','solved');return}
 check(!e.resolved,'対応済みです');
 if(phase===0||(phase===3&&!e.item)){
  check(a.confirmed===true,'チームで話し合って確認してください');
  check(phase===0?Object.keys(team.seen).length===room.size:Array.from({length:room.size},(_,i)=>team.team*room.size+i).every(seat=>team.allocations.some(x=>x.seat===seat&&x.item===member(seat,room).need&&x.confirmed)),'先に基本ミッションを完了してください');
  check(!e.confirmations.includes(actor.seat),'別の住民が確認してください');
  e.confirmations.push(actor.seat);e.resolved=e.confirmations.length>=2;
 }else if(phase===2){check(a.confirmed===true&&actor.seat!==e.target&&team.roster[e.target]?.confirmed,'指定住民の本人確認後、別の住民が照合してください');e.confirmations.push(actor.seat);e.resolved=true}
 else if(phase===4){check(team.picto.some(p=>p.verifiedBy!==null)&&team.facilities['受付']===0,'案内を確認し、受付を入口側に配置してください');e.confirmations.push(actor.seat);e.resolved=true}
 else throw Error('追加の描画または支援要請で対応してください');
 if(e.resolved)record(room,actor,'突発イベントの対応を確認','solved');
}
export function shelterApply(room,actor,a){
 const host=()=>check(actor.host,'ホストのみ操作できます');
 const running=()=>check(room.status==='running','ゲームが進行中ではありません');
 if(a.type==='start'){host();check(room.status==='lobby'&&Object.keys(room.players).length===room.teams*room.size,'全席の参加を確認してください');room.status='running';room.stageAt=room.startedAt=Date.now()}
 else if(a.type==='next'){host();running();check(a.confirm===true||room.shelter.every(t=>shelterProgress(room,t.team,room.stage).done),'未解決の課題があります');if(room.stage===4)room.status='reflection';else{room.stage++;room.stageAt=Date.now();room.pauseAt=null;room.extraSeconds=0}}
 else if(a.type==='finish'){host();check(room.status==='reflection','振り返りを開始してください');room.status='finished'}
 else if(a.type==='pause'){host();running();if(room.pauseAt===null)room.pauseAt=Date.now();else{room.stageAt+=Date.now()-room.pauseAt;room.pauseAt=null}}
 else if(a.type==='extend'){host();running();check(room.extraSeconds<600,'延長は最大10分です');room.extraSeconds+=60}
 else if(a.type==='event'){host();running();launchIncident(room)}
 else {
  running();check(!actor.host&&own(room,actor.team,actor.seat),'参加者として操作してください');const team=room.shelter[actor.team],seat=actor.seat;
  const stage=n=>check(room.stage>=n,'まだこのミッションは開始していません');
  const target=()=>check(own(room,actor.team,a.seat),'同じチームの席を選択してください');
  if(a.type==='s-link-support'){stage(0);
   const c=team.supportCases?.find(c=>c.seat===seat);check(c&&!c.resolved,'あなたの困りごとは解決済みです');
   const support=team.supportCards.find(x=>x.code===String(a.code??'').trim().toUpperCase());
   check(support&&support.target===seat&&support.owner!==seat,'この支援カードはあなたの困りごとに対応していません。仲間と相談してください');
   check(!support.used&&!c.linked.some(x=>x.owner===support.owner),'同じ仲間の支援はすでに接続済みです');
   support.used=true;c.linked.push({id:support.id,owner:support.owner,title:support.title,detail:support.detail});
   room.connections.push({stage:0,from:actor.team,to:actor.team,fromSeat:support.owner,toSeat:seat,method:'support'});
   if(c.linked.length===c.required){c.resolved=true;team.seen[seat]={by:c.linked[0].owner,method:'support',need:c.need,skill:c.skill};record(room,actor,c.name+'の困りごとを解決（'+c.required+'枚の支援）','solved')}else record(room,actor,'支援カードを接続 '+c.linked.length+'/'+c.required,'connect');
  }
  else if(a.type==='s-seen'){stage(0);check(!team.supportCases,'新しいミッションでは困りごとの支援カードを接続してください');target();check(a.seat!==seat&&a.confirmed===true,'相手と会話して確認してください');if(!team.seen[a.seat]){const p=member(a.seat,room);const code=peerCode(room,a.seat);check(!code||a.code===code,'相手本人のQRまたは接続コードを確認してください');check(['speech','gesture','drawing'].includes(a.method),'伝え合った方法を選択してください');check(a.need===p.need&&a.skill===p.skill,'聞き取り内容が役割カードと一致しません。相手にもう一度確認してください');team.seen[a.seat]={by:seat,method:a.method,need:p.need,skill:p.skill};room.connections.push({stage:0,from:actor.team,to:actor.team,fromSeat:seat,toSeat:a.seat,method:team.seen[a.seat].method});record(room,actor,'安否・協力の確認','connect')}}
  else if(a.type==='s-draw'){stage(1);const p=team.picto[a.index];check(p&&p.owner===seat,'担当のピクトグラムを描いてください');check(!p.verifiedBy&&p.verifiedBy!==0,'確認済みです');check(Array.isArray(a.strokes)&&a.strokes.length>0&&a.strokes.length<=25&&a.strokes.every(s=>Array.isArray(s)&&s.length>=2&&s.every(pt=>Array.isArray(pt)&&pt.length===2&&pt.every(v=>Number.isInteger(v)&&v>=0&&v<=100)))&&a.strokes.reduce((n,s)=>n+s.length,0)<=180,'描画データが不正です');p.strokes=a.strokes;record(room,actor,'ピクトグラムを送信')}
  else if(a.type==='s-guess'){stage(1);const p=team.picto[a.index];check(p&&p.owner!==seat&&p.strokes&&p.verifiedBy===null,'別の住民が意味を確認してください');check(a.label===p.label,'意味が違います。作成者と相談してください');p.verifiedBy=seat;const e=incidentFor(team,1);if(e&&e.index===a.index){e.resolved=true;e.confirmations=[seat];record(room,actor,'停電時の追加案内が伝わった！','solved')}else record(room,actor,'案内が伝わった！','solved')}
  else if(a.type==='s-roster'){stage(2);target();check(seat!==a.seat&&team.seen[a.seat],'本人と会話し、安否を確認してください');check(!team.roster[a.seat]?.confirmed,'確認済みです');check(a.fields&&ROSTER_FIELDS.every(k=>RESIDENTS.some(p=>p[k]===a.fields[k])),'架空の選択肢から入力してください');team.roster[a.seat]={fields:Object.fromEntries(ROSTER_FIELDS.map(k=>[k,a.fields[k]])),by:seat,confirmed:false};record(room,actor,'聞き取りを登録')}
  else if(a.type==='s-confirm-roster'){stage(2);const r=team.roster[seat];check(r&&!r.confirmed,'確認待ちの名簿がありません');check(ROSTER_FIELDS.every(k=>r.fields[k]===member(seat,room)[k]),'役割カードと違う項目があります。聞き取り担当に修正を依頼してください');r.confirmed=true;record(room,actor,'名簿を本人確認','solved')}
  else if(a.type==='s-allocate'){stage(3);target();const r=team.roster[a.seat];check(r?.confirmed,'先に本人確認済みの名簿を作成してください');check(Object.hasOwn(team.stock,a.item)&&available(team,a.item)>0,'在庫が不足しています');check(!team.allocations.some(x=>x.seat===a.seat&&x.item===a.item),'同じ物資は配布済みです');team.allocations.push({seat:a.seat,item:a.item,by:seat,confirmed:false});record(room,actor,'物資を配布')}
  else if(a.type==='s-return'){stage(3);target();const i=team.allocations.findIndex(x=>x.seat===a.seat&&x.item===a.item&&!x.confirmed);check(i>=0,'再配分できません');team.allocations.splice(i,1)}
  else if(a.type==='s-receive'){stage(3);const x=team.allocations.find(x=>x.seat===seat&&x.item===a.item&&!x.confirmed);check(x&&x.item===member(seat,room).need,'本人の必要物資と一致しません。再配分を相談してください');x.confirmed=true;record(room,actor,'本人が物資を受領','solved')}
  else if(a.type==='s-request'){stage(3);const e=incidentFor(team,3),forEvent=e&&!e.resolved&&e.item===a.item;check(Object.hasOwn(team.stock,a.item)&&available(team,a.item)===0&&(!team.requests[a.item]||forEvent||room.scenarioMode&&room.scenarioMode!=='standard'),'不足している物資のみ支援要請できます');check(Object.entries(team.roster).some(([k,r])=>r.confirmed&&r.fields.need===a.item&&!team.allocations.some(x=>x.seat===Number(k)&&x.item===a.item)),'確認済みの未配布ニーズがありません');team.requests[a.item]=(Number(team.requests[a.item])||0)+1;team.stock[a.item]+=2;if(forEvent){e.resolved=true;e.confirmations=[seat]}record(room,actor,forEvent?'配送遅延：支援窓口から物資を受領':'外部支援窓口から物資を受領')}
  else if(a.type==='s-place'){stage(4);target();check(Number.isInteger(a.cell)&&ZONES[a.cell]&&ZONES[a.cell]!=='通路'&&ZONES[a.cell]!=='救護・相談','生活エリアを選択してください');check(team.roster[a.seat]?.confirmed,'名簿を本人確認してください');check(room.scenarioMode==='standard'||!room.scenarioMode||Object.entries(team.placements).filter(([k,v])=>Number(k)!==a.seat&&v===a.cell).length<ZONE_CAPACITY[a.cell],'この生活エリアは満員です。別の場所を相談してください');team.placements[a.seat]=a.cell;delete team.agreements[a.seat]}
  else if(a.type==='s-agree'){stage(4);const cell=team.placements[seat];check(Number.isInteger(cell),'生活場所を配置してください');const r=member(seat,room);check(r.zone==='共用'||ZONES[cell]===r.zone,'希望する生活場所と異なります。チームで相談してください');team.agreements[seat]=true;record(room,actor,'生活場所を本人確認','solved')}
  else if(a.type==='s-facility'){stage(4);check(FACILITIES.includes(a.facility)&&Number.isInteger(a.cell)&&ZONES[a.cell]&&ZONES[a.cell]!=='通路','通路以外に設備を配置してください');team.facilities[a.facility]=a.cell;if(a.facility==='受付'&&a.cell!==0&&incidentFor(team,4)?.resolved){incidentFor(team,4).resolved=false;incidentFor(team,4).confirmations=[]}}
  else if(a.type==='s-event'){const phase=a.stage??4;check(Number.isInteger(phase)&&phase>=0&&phase<=4,'ミッションが不正です');stage(phase);resolveIncident(room,actor,team,phase,a)}
  else throw Error('未対応の操作');
 }
 room.revision++;return room;
}
export function shelterView(room,actor){
 const host=!!actor.host,shared=!!actor.shared;
 const teamView=t=>{const copy=clone(t);if(shared){delete copy.peerCodes;copy.supportCards=[]}else if(!host){delete copy.roles;delete copy.peerCodes;if(copy.supportCases){copy.supportCases=copy.supportCases.map(c=>c.seat===actor.seat||c.resolved||['reflection','finished'].includes(room.status)?c:{seat:c.seat,required:c.required,linkedCount:c.linked.length,resolved:false});copy.supportCards=copy.supportCards.filter(c=>c.owner===actor.seat).map(({target,...c})=>c)}}copy.picto=copy.picto.map(p=>({...p,label:host||shared||p.owner===actor.seat||p.verifiedBy!==null?p.label:undefined}));return copy};
 return {version:2,mode:'shelter',hybrid:!!room.hybrid,teamKeys:host?room.teamKeys:undefined,scenarioMode:room.scenarioMode||'standard',eventVariants:host?room.eventVariants:undefined,id:room.id,teams:room.teams,size:room.size,stage:room.stage,status:room.status,revision:room.revision,startedAt:room.startedAt,stageAt:room.stageAt,pauseAt:room.pauseAt,extraSeconds:room.extraSeconds,players:Object.values(room.players).map(({token,...p})=>p),actor:host?{host:true}:{seat:actor.seat,team:actor.team,name:actor.name,shared},resident:host?undefined:member(actor.seat,room),peerCode:host?undefined:peerCode(room,actor.seat),shelter:host?room.shelter.map(teamView):[teamView(room.shelter[actor.team])],missions:SHELTER_STAGES.map((_,s)=>room.shelter.map(t=>shelterProgress(room,t.team,s))),connections:room.connections,events:INCIDENTS.map((d,i)=>({stage:i,id:incidentDefinition(i,room.eventVariants?.[i]).id,title:incidentDefinition(i,room.eventVariants?.[i]).title,teams:(host?room.shelter:[room.shelter[actor.team]]).filter(t=>incidentFor(t,i)).map(t=>({team:t.team,resolved:!!incidentFor(t,i).resolved}))})).filter(e=>e.teams.length),log:host?room.log:room.log.filter(l=>l.text.startsWith('TEAM '+String.fromCharCode(65+actor.team)+'｜')),cards:[]};
}
