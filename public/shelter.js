import {COMMUNITY_PROFILES,EXTRA_STOCK,EXTRA_PICTOS,COMMUNITY_INCIDENTS} from './shelter-expansion.js?v=20261227community';
// Original fictional training scenario; no real participant medical data.
export const SHELTER_STAGES=[
 {name:'町内の仲間を探せ',en:'FIND YOUR NEIGHBORS',time:'発災直後',minutes:5,scene:0,brief:'自分の困りごとに必要な支援カードを仲間から集め、QRでつなげよう。'},
 {name:'ピクトグラムを作れ',en:'DRAW TO CONNECT',time:'発災後1時間',minutes:8,scene:4,brief:'言葉を使わずに案内を描き、別の住民に意味が伝わるか確かめる。'},
 {name:'住民の情報を集めろ',en:'KNOW YOUR COMMUNITY',time:'発災後3時間',minutes:7,scene:1,brief:'相手の話を聞いて架空の名簿に入力し、本人に確認してもらう。'},
 {name:'必要な物資を届けろ',en:'SHARE THE SUPPLIES',time:'発災後6時間',minutes:8,scene:3,brief:'確認した名簿をもとに、限られた物資を公平に配布する。'},
 {name:'誰も取り残さない避難所をつくれ',en:'BUILD A SHELTER',time:'発災後24〜72時間',minutes:7,scene:2,brief:'名簿・物資・案内を照合し、住民と設備を配置して全員の合意を得よう。'}
];
// Story and event text describe fictional exercise conditions, not emergency instructions.
export const STORY=[
 {heading:'その朝、街が変わった。',text:'突然、地面が激しく揺れた。家屋は傷つき、道路にはがれきが散らばっている。集まった住民の中には、言葉が通じず困っている人もいる。まず、互いの状況を知ることから始めよう。',goal:'住民本人が、必要な枚数の支援カードを異なる仲間から集めてQRで接続する。全員の困りごとの支援方針が成立するとクリア。',guide:'困りごとを伝え、仲間が持つ支援カードの内容を相談する。本人が適切なQRをすべて読み取ると1件解決。実際の物資配布はミッション4で行う。'},
 {heading:'言葉が通じなくても、伝えられる。',text:'避難所には、異なる言語を使う住民が集まっている。案内を読めない人にも、必要な情報を届けたい。',goal:'文字に頼らない案内を描き、別の住民に意味を確認してもらおう。',guide:'絵の上手さを評価しない。相手が何を読み取ったか、分からなかった点を聞く。'},
 {heading:'一人ひとりの事情を知る。',text:'受付が始まった。全員に同じ支援が必要とは限らない。見た目からは分からない希望もある。',goal:'架空の名簿を作成し、それぞれの本人確認を受けよう。',guide:'架空情報のみ扱う。本人の確認を取る意味、情報の共有範囲を話し合う。'},
 {heading:'届いた物資は、限られている。',text:'倉庫には数種類の備蓄が届いた。でも、人数分すべてがそろっているわけではない。',goal:'必要なものを届け、不足時は支援窓口に相談しよう。',guide:'同じ物資を全員に配ることと、必要に応じて配ることの違いを問いかける。受領確認まで行う。'},
 {heading:'ここが、みんなの生活の場になる。',text:'避難生活は続く。通路、生活場所、案内、相談先を考え、安心して過ごせる空間を一緒に作りたい。',goal:'確認済みの住民名簿と受領済み物資、体育館の設備条件を照合する。全員の希望に合う生活場所・6種類の設備・必要枚数の確認済み案内（基本2枚・応用は3枚）をそろえ、住民本人が合意するとクリア。',guide:'名簿・物資の引き継ぎ資料を使い、住民の希望から生活場所を推理させる。施設の条件から設備の配置を考え、本人の合意を得る。未完了の案内や物資は前のミッションに戻って解決できる。マップ・定員はゲーム用。'}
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
 {name:'マリア',age:'22',language:'ポルトガル語',family:'ひとり',health:'休息が必要',diet:'特になし',need:'毛布',skill:'ポルトガル語の案内',rule:'短い日本語とポルトガル語、絵で話す。',message:'Preciso de um cobertor. Posso ajudar com avisos em português.',zone:'静養'},
 ...COMMUNITY_PROFILES.map(p=>p.person)
];
// Fictional, situation-specific role directions. Never assume a person's real
// abilities from nationality, age, or a diagnosis; accessibility UI stays intact.
export const COMMUNICATION_METHODS={speech:'日本語で会話',easy:'短い言葉・はい／いいえ＋指差し',gesture:'身振り・指差し',drawing:'絵・大きな図'};
const ROLE_INTERACTIONS=[
 {situation:'今回の状況：日本語の詳しい説明や文章は理解できない。ネパール語は使える。',constraint:'日本語の発話は「はい・いいえ・どこ・ありがとう」のみ。長い日本語を見せず、指差し・絵・短い確認を使う。',methods:['easy','gesture','drawing'],focus:'食事条件を仲間に確認してもらう。'},
 {situation:'今回の状況：地震で眼鏡をなくし、疲れて休みたい。細かい文字は読みづらい。会話は理解できる。',constraint:'短い声かけ・指差しで確認する。小さい文字のカードを読むだけでは確認しない。操作は自分の端末で行ってよい。',methods:['speech','easy','gesture'],focus:'毛布と休息場所を仲間に相談し、町の情報を伝える。'},
 {situation:'今回の状況：乳児と一緒に避難し、詳しい日本語と長い説明は難しい。',constraint:'短い単語・身振り・絵で必要な用品を確認。乳児の世話をしながら相談する想定。',methods:['easy','gesture','drawing'],focus:'おむつの受け取りを仲間に頼み、物資整理の知識を提供する。'},
 {situation:'今回の状況：移動経路に配慮が必要。受付では記録を手伝える。',constraint:'自分の移動先を一人で決めず、通路と希望を仲間と確認する。障がいを身体でまねない。',methods:['speech','easy','drawing'],focus:'通路・段ボールベッドを相談し、受付の記録を支援する。'},
 {situation:'今回の状況：英語は使えるが、詳しい日本語の食材表示は理解しづらい。',constraint:'日本語は短い言葉と絵で確認し、食材を一緒に確認してから合意する。',methods:['easy','drawing','gesture'],focus:'食材の確認を頼み、英語の案内を支援する。'},
 {situation:'今回の状況：人前で個人的な事情を話すことに抵抗がある。',constraint:'相談相手を選び、必要な情報だけ確認する。相手の私的な情報を大声で共有しない。',methods:['speech','easy','drawing'],focus:'間仕切りを相談し、掲示物づくりを支援する。'},
 {situation:'今回の状況：端末の操作は得意だが、自分一人では物資を受け取れない。',constraint:'操作を代行して済ませず、相手の端末で本人が理解・確認するまで待つ。',methods:['speech','easy','gesture','drawing'],focus:'飲料水を相談し、操作方法を分かりやすく伝える。'},
 {situation:'今回の状況：乳児と避難しており、詳しい日本語でのやり取りが難しい。',constraint:'短い単語・身振り・絵で相談する。必要な用品を本人確認してから受け取る。',methods:['easy','gesture','drawing'],focus:'乳児用品を相談し、ベトナム語の案内を支援する。'},
 {situation:'今回の状況：長く立っていると疲れやすく、家族と休める場所が必要。',constraint:'短い会話か図で希望を確認し、移動先は仲間と相談する。実際に立ったり疲労を演じたりしなくてよい。',methods:['speech','easy','drawing'],focus:'休息設備を依頼し、近所の情報を伝える。'},
 {situation:'今回の状況：英語は使えるが、複雑な日本語の食品表示は理解しづらい。',constraint:'短い言葉・指差し・絵で食材を照合する。詳しい日本語の文章だけで合意しない。',methods:['easy','gesture','drawing'],focus:'食材を確認し、物資の仕分けを手伝う。'},
 {situation:'今回の状況：家族のプライバシーを守れる場所を探している。',constraint:'個人的な希望は相手を選んで伝え、本人に確認せず他人の場所を決めない。',methods:['speech','easy','drawing'],focus:'家族の生活場所を相談し、案内を作る。'},
 {situation:'今回の状況：疲れて休みたい。ポルトガル語は使えるが詳しい日本語は難しい。',constraint:'短い言葉・指差し・絵で意思を伝える。理解した内容を確認してから受領する。',methods:['easy','gesture','drawing'],focus:'毛布を相談し、ポルトガル語の案内を提供する。'},
 ...COMMUNITY_PROFILES.map(p=>p.interaction)
];
export function roleInteraction(resident){return ROLE_INTERACTIONS[RESIDENTS.findIndex(r=>r.name===resident?.name)]??ROLE_INTERACTIONS[6]}
export function compatibleMethods(room,from,to){const a=roleInteraction(residentAt(room,from)),b=roleInteraction(residentAt(room,to));return a.methods.filter(m=>b.methods.includes(m))}
const methodAllowed=(room,from,to,method)=>compatibleMethods(room,from,to).includes(method);
export const SCENARIO_MODES={standard:'標準｜固定シナリオ',varied:'変化｜住民・在庫・イベントを抽選',challenge:'応用｜物資不足が多い'};
const ALTERNATE=[
 {title:'連絡の行き違い',text:'訓練シナリオ：集合場所が変わり、連絡が届かない住民がいます。'},
 {title:'新しい案内が必要',text:'訓練シナリオ：案内の場所が変わり、新しい絵による表示が必要です。'},
 {title:'受付記録の更新',text:'訓練シナリオ：受付担当が交代したため、記録の確認を依頼されました。'},
 {title:'備蓄の再配分',text:'訓練シナリオ：別の場所にも物資が必要となり、予定の在庫が変更されました。'},
 {title:'受付の場所が分からない',text:'訓練シナリオ：初めて来た住民から、受付への案内を頼まれました。'}
];
export const incidentDefinition=(stage,variant=0)=>variant>=2&&COMMUNITY_INCIDENTS[stage]?.[variant-2]?{...INCIDENTS[stage],...COMMUNITY_INCIDENTS[stage][variant-2],id:INCIDENTS[stage].id+'-community-'+variant}:variant===1?{...INCIDENTS[stage],...ALTERNATE[stage],id:INCIDENTS[stage].id+'-alternate'}:INCIDENTS[stage];
const rand=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n;
const shuffled=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
export const ROSTER_FIELDS=['name','age','language','family','health','diet','need','skill'];
export const FIELD_NAMES={name:'架空の名前',age:'年齢',language:'使用言語',family:'家族構成',health:'健康・支援',diet:'食事条件',need:'必要物資',skill:'提供できる技能'};
export const PICTOS=['トイレ','飲料水','食事配布','救護・相談','充電場所','受付',...EXTRA_PICTOS];
const STANDARD_STOCK={'飲料水':3,'保存食（食事条件対応）':1,'毛布':1,'おむつ':1,'段ボールベッド':1,'パーティション':1};
export const STOCK={...STANDARD_STOCK,...EXTRA_STOCK};
export const ZONES=['入口側','共用','通路','家族','通路','静養','共用','通路','救護・相談','静養','家族','通路'];
export const ZONE_CAPACITY=[2,3,0,3,0,3,3,0,0,3,3,0];
export const FACILITIES=['受付','トイレ','飲料水','食事配布','救護・相談','充電場所'];
// Fictional school gym: immutable physical clues, not real-world facility standards.
export const LAYOUT_VERSION=2;
export const FLOOR_AREAS=[
 {name:'入口側',feature:'正面出入口・段差の少ない経路',short:'入口に近い',mark:'IN',kind:'entry'},
 {name:'北側共用',feature:'既設トイレへの扉・給水口',short:'トイレ・給水口',mark:'WC',kind:'common'},
 {name:'主通路',feature:'正面入口から救護室へ通じる動線',short:'移動用',mark:'↕',kind:'aisle'},
 {name:'家族 A',feature:'家族の生活・乳児の世話に配慮した区画',short:'家族の生活',mark:'F1',kind:'family'},
 {name:'主通路',feature:'生活区画を結ぶ通路',short:'移動用',mark:'↕',kind:'aisle'},
 {name:'静養 A',feature:'人の往来が少ない奥側・間仕切りあり',short:'静かな奥側',mark:'Q1',kind:'quiet'},
 {name:'南側共用',feature:'物資搬入口・壁面コンセント',short:'荷物・電源',mark:'PWR',kind:'common'},
 {name:'主通路',feature:'非常口までの避難経路',short:'移動用',mark:'↕',kind:'aisle'},
 {name:'救護・相談',feature:'救護室・個別相談の場所',short:'相談室',mark:'＋',kind:'medical'},
 {name:'静養 B',feature:'間仕切り付きの生活区画',short:'静かな区画',mark:'Q2',kind:'quiet'},
 {name:'家族 B',feature:'家族で過ごせる間仕切り区画',short:'家族の生活',mark:'F2',kind:'family'},
 {name:'非常口通路',feature:'非常口・通り抜け専用',short:'非常口',mark:'OUT',kind:'aisle'}
];
export const LAYOUT_FACILITY_RULES={
 '受付':{cells:[0],clue:'初めて来た人が正面出入口からすぐ見つけられる場所。'},
 'トイレ':{cells:[1],clue:'既設トイレへの案内を、実際の扉がある共用区画に出す。'},
 '飲料水':{cells:[1,6],clue:'給水口または物資搬入口のある共用区画で配布できる。'},
 '食事配布':{cells:[6],clue:'物資搬入口の近く。トイレ案内・静養場所と分けて配布する。'},
 '救護・相談':{cells:[8],clue:'救護室のある専用区画。生活区画と区別して相談できる場所。'},
 '充電場所':{cells:[6],clue:'壁面コンセントを利用し、ケーブルが主通路を横断しない場所。'}
};
const LAYOUT_RESIDENT_NOTES={
 'サンギタ':'食材を確認したり案内を手伝ったりするため、情報や配布の担当と交流しやすい生活場所を希望。',
 '佐藤':'横になって休める、人の往来や話し声の少ない場所を希望。',
 'ルイス':'乳児の世話や家族との生活に落ち着いて取り組める区画を希望。',
 '田中':'移動経路の確保が必要。段差が少なく正面出入口に近い場所を希望。',
 'アミナ':'食材や案内について他の住民と相談しやすい生活場所を希望。',
 '鈴木':'家族との生活に加え、特に周囲からの視線を避けられる静かな場所を希望。',
 '伊藤':'給水やスマートフォンの支援で他の住民と相談しやすい場所を希望。',
 'リン':'乳児を連れている。家族の世話をするためのまとまった場所を希望。',
 '山本':'横になって休む必要があり、落ち着いた場所を希望。',
 'マルコ':'物資の仕分けや食材確認のため、他の住民と交流しやすい場所を希望。',
 '小林':'家族が一緒に過ごせる間仕切りのある生活場所を希望。',
 'マリア':'疲れて休息が必要。人の出入りが少ない落ち着いた場所を希望。',
 ...Object.fromEntries(COMMUNITY_PROFILES.map(p=>[p.person.name,p.layout]))
};
export function layoutEvaluation(room,t){
 const seats=Array.from({length:room.size},(_,i)=>t.team*room.size+i);
 const occupancy=ZONES.map((_,i)=>Object.values(t.placements||{}).filter(c=>c===i).length);
 const residents=seats.map(seat=>{
  const p=residentAt(room,seat),record=t.roster[seat],confirmed=record?.confirmed===true,cell=t.placements[seat],placed=Number.isInteger(cell)&&ZONE_CAPACITY[cell]>0;
  const supplied=t.allocations.some(a=>a.seat===seat&&a.item===p.need&&a.confirmed);
  const suitable=confirmed&&placed&&ZONES[cell]===p.zone&&occupancy[cell]<=ZONE_CAPACITY[cell];
  return {seat,confirmed,placed,cell:placed?cell:null,supplied,appropriate:suitable,agreed:suitable&&supplied&&t.agreements[seat]===true,note:confirmed?LAYOUT_RESIDENT_NOTES[p.name]:undefined};
 });
 const facilities=FACILITIES.map(name=>{const rule=LAYOUT_FACILITY_RULES[name],cell=t.facilities[name],placed=Number.isInteger(cell);return {name,cell:placed?cell:null,placed,appropriate:placed&&rule.cells.includes(cell)}});
 const placements=residents.filter(r=>r.appropriate).length,agreed=residents.filter(r=>r.agreed).length,facilityCount=facilities.filter(f=>f.appropriate).length,signs=t.picto.filter(p=>p.verifiedBy!==null).length;
 const requiredSigns=t.pictoBaseCount??2;
 return {residents,facilities,placements,agreed,facilityCount,signs,requiredSigns,signsReady:signs>=requiredSigns,complete:agreed===room.size&&facilityCount===FACILITIES.length&&signs>=requiredSigns};
}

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
const COMMUNITY_PLANS=Object.fromEntries(COMMUNITY_PROFILES.map(p=>[p.person.name,p.plan]));
const sampleRoles=size=>{const ids=shuffled(RESIDENTS.map((_,i)=>i)),roles=[ids.find(i=>RESIDENTS[i].language!=='日本語'),ids.find(i=>RESIDENTS[i].language==='日本語')];for(const i of ids){if(roles.length>=size)break;if(roles.includes(i))continue;const zone=RESIDENTS[i].zone,capacity=ZONES.reduce((n,z,c)=>n+(z===zone?ZONE_CAPACITY[c]:0),0);if(roles.filter(j=>RESIDENTS[j].zone===zone).length<capacity)roles.push(i)}return shuffled(roles)};
function buildSupportCases(room,onlyTeam=null){
 const used=new Set(room.shelter.flatMap(t=>[...(t.peerCodes||[]),...(t.team!==onlyTeam?(t.supportCards||[]).map(c=>c.code):[])]));
 const newCode=()=>{let code;do{code='BQ'+Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>linkAlphabet[x%linkAlphabet.length]).join('')}while(used.has(code));used.add(code);return code};
 for(const t of room.shelter){if(onlyTeam!==null&&t.team!==onlyTeam)continue;t.supportCases=[];t.supportCards=[];const base=t.team*room.size;
 for(let i=0;i<room.size;i++){const seat=base+i,p=member(seat,room),plan=COMMUNITY_PLANS[p.name]??SUPPORT_PLANS[p.need],required=Math.min(room.size-1,room.contentVersion>=2&&room.scenarioMode==='challenge'?4:room.size===3?2:(i%2===0?3:2));
  const cue=room.rolePlay?'相手の困りごとを聞き、支援の内容が合う住民を探そう。':p.language+'・'+p.need+'・'+p.name;
  t.supportCases.push({seat,name:p.name,problem:plan.problem,need:p.need,skill:p.skill,required,linked:[],resolved:false});
  for(let j=0;j<required;j++){const [title,detail]=room.size===2?[plan.steps[0][0]+"・支援の相談",plan.steps.map(step=>step[1]).join("／")]:(plan.steps[j]??['引き継ぎと再確認','本人と解決方針をもう一度確認し、同意した内容だけを担当者へ引き継ぐ。']);t.supportCards.push({id:'support-'+seat+'-'+j,owner:base+(i+j+1)%room.size,target:seat,code:room.hybrid&&room.scenarioMode==='standard'?'BQH'+linkAlphabet[room.size]+linkAlphabet[t.team]+linkAlphabet[i]+linkAlphabet[j]+'AAA':newCode(),cue,title,detail,used:false,...(room.rolePlay?{choices:shuffled([title,...shuffled(Object.values({...SUPPORT_PLANS,...COMMUNITY_PLANS}).flatMap(p=>p.steps.map(x=>x[0])).filter(x=>x!==title)).slice(0,2)])}:{} )})}
 }}
}
export function makeShelter(room,scenarioMode='standard'){
 check(Object.hasOwn(SCENARIO_MODES,scenarioMode),'シナリオ設定が不正です');room.scenarioMode=scenarioMode;room.contentVersion=2;room.eventVariants=Array.from({length:5},()=>scenarioMode==='standard'?0:rand(4));
 room.mode='shelter';room.layoutVersion=LAYOUT_VERSION;room.pauseAt=null;room.extraSeconds=0;room.shelter=Array.from({length:room.teams},(_,team)=>({team,seen:{},picto:[{label:PICTOS[team%6],owner:team*room.size,strokes:null,verifiedBy:null},{label:PICTOS[(team+2)%6],owner:team*room.size+1,strokes:null,verifiedBy:null}],roster:{},stock:{...STANDARD_STOCK},allocations:[],requests:{},placements:{},facilities:{},agreements:{},event:null,eventResolved:false,incidents:{}}));
 if(scenarioMode!=='standard')for(const t of room.shelter){
  t.roles=sampleRoles(room.size);const labels=shuffled(PICTOS);t.pictoBaseCount=scenarioMode==='challenge'&&room.size>=3?3:2;
  t.picto=labels.slice(0,t.pictoBaseCount).map((label,i)=>({label,owner:t.team*room.size+i,strokes:null,verifiedBy:null}));
  for(const item of new Set([...Object.keys(STANDARD_STOCK),...t.roles.map(i=>RESIDENTS[i].need)])){const demand=t.roles.filter(i=>RESIDENTS[i].need===item).length;t.stock[item]=scenarioMode==='challenge'?Math.max(0,demand-1-rand(2)):Math.max(0,demand+rand(3)-1)}
 }
 if(room.roleMode==='choice'&&!room.hybrid)for(const t of room.shelter){t.roles??=Array.from({length:room.size},(_,i)=>i);t.roleClaims={}}
 if(room.pace==='team')for(const t of room.shelter){t.stage=0;t.stageAt=null;t.extraSeconds=0}
 generatePeerCodes(room);buildSupportCases(room);
 return room;
}
// Independent team clocks and stages are authoritative; older rooms keep synchronized rules.
export const teamStage=(room,t)=>room.pace==='team'?(t.stage??0):room.stage;
export function releaseRole(room,seat){const t=room.shelter?.[Math.floor(seat/room.size)];if(t?.roleClaims)delete t.roleClaims[seat]}
function chooseRole(room,actor,a){
 check(room.status==='lobby'&&room.roleMode==='choice'&&!room.hybrid&&!actor.host&&own(room,actor.team,actor.seat),'待機中の個人端末でのみ役割を選べます');
 const t=room.shelter[actor.team],i=actor.seat%room.size;
 check(t.roleClaims&&t.roles,'役割選択は利用できません');
 const role=a.role===null?t.roles[i]:a.role,j=t.roles.indexOf(role);
 check(Number.isInteger(role)&&j>=0,'このチームの役割を選んでください');
 check(j===i||!t.roleClaims[actor.team*room.size+j],'この役割は他の仲間が選択済みです');
 if(j!==i){[t.roles[i],t.roles[j]]=[t.roles[j],t.roles[i]];buildSupportCases(room,actor.team)}
 t.roleClaims[actor.seat]=true;
}
function syncTeamStage(room){
 const active=room.shelter.filter(t=>t.stage<5);
 if(!active.length){room.stage=4;room.status='reflection';return}
 room.stage=Math.min(...active.map(t=>t.stage));
 const first=active.find(t=>t.stage===room.stage);room.stageAt=first.stageAt;room.extraSeconds=first.extraSeconds;
}
function advanceTeam(room,t,phase,force=false){
 check(Number.isInteger(phase)&&phase===t.stage&&phase<5,'ミッションはすでに進みました');
 check(force||shelterProgress(room,t.team,phase).done,'先に現在のミッションをチームで完了してください');
 t.stage++;t.stageAt=Date.now();t.extraSeconds=0;
 record(room,{team:t.team},t.stage===5?'全ミッションの振り返りへ':SHELTER_STAGES[t.stage].name+' 開始','event');
}
export function shelterProgress(room,t,s){
 const team=room.shelter[t],size=room.size;
 const n=[Object.keys(team.seen).length,team.picto.filter(p=>p.verifiedBy!==null).length,Object.values(team.roster).filter(r=>r.confirmed).length,Array.from({length:size},(_,i)=>i+t*size).filter(seat=>team.allocations.some(a=>a.seat===seat&&a.item===member(seat,room).need&&a.confirmed)).length,Object.keys(team.agreements).length+(Object.keys(team.facilities).length>=2?1:0)+(team.event&&team.eventResolved?1:0)];
 const incident=incidentFor(team,s),extra=incident&&s!==1?1:0,handled=extra&&incident.resolved?1:0;
 const required=[size,team.picto.length,size,size,size+1+(team.event?1:0)][s]+extra;
 let connected=n[s]+handled,total=required;
 if(s===4&&room.layoutVersion>=LAYOUT_VERSION){
  const q=layoutEvaluation(room,team);
  connected=q.agreed+q.facilityCount+(q.signsReady?1:0)+(team.event&&team.eventResolved?1:0)+handled;
  total=size+FACILITIES.length+1+(team.event?1:0)+extra;
 }
 return {stage:s,mission:t,team:t,title:SHELTER_STAGES[s].name,connected,required:total,ready:connected===total,done:connected===total};
}
const record=(room,actor,text,kind='info')=>{room.log.unshift({text:'TEAM '+String.fromCharCode(65+actor.team)+'｜'+text,kind,at:Date.now()});room.log=room.log.slice(0,80)};
const available=(team,item)=>team.stock[item]-team.allocations.filter(x=>x.item===item).length;
function launchIncident(room){
 const phase=room.stage,variant=room.eventVariants?.[phase]??0,def=incidentDefinition(phase,variant);
 const targets=room.shelter.filter(t=>teamStage(room,t)===phase&&!incidentFor(t,phase));
 check(targets.length,'現在のミッションの突発イベントは発生済みです');
 for(const team of targets){
  team.incidents??={};
  const e={id:def.id,variant,stage:phase,resolved:false,confirmations:[],at:Date.now()};
  if(phase===1){const unused=PICTOS.filter(x=>!team.picto.some(p=>p.label===x));const label=unused.includes(def.preferredPicto)?def.preferredPicto:room.scenarioMode&&room.scenarioMode!=='standard'?unused[rand(unused.length)]:unused[0];e.index=team.picto.length;team.picto.push({label,owner:team.team*room.size+(e.index%room.size),strokes:null,verifiedBy:null})}
  if(phase===2){e.target=team.team*room.size+(room.scenarioMode&&room.scenarioMode!=='standard'?rand(room.size):(team.team+1)%room.size);if(def.priority){const candidates=Array.from({length:room.size},(_,i)=>team.team*room.size+i).filter(seat=>member(seat,room)[def.priority]!== (def.priority==='diet'?'特になし':'ひとり'));if(candidates.length)e.target=candidates[rand(candidates.length)]}if(team.roster[e.target])team.roster[e.target].confirmed=false}
  if(phase===3){const pending=Array.from({length:room.size},(_,i)=>team.team*room.size+i).filter(seat=>!team.allocations.some(a=>a.seat===seat&&a.item===member(seat,room).need));if(pending.length){e.item=member(pending.find(seat=>def.preferredItems?.includes(member(seat,room).need))??pending[0],room).need;e.withheld=available(team,e.item);team.stock[e.item]-=e.withheld}}
  if(phase===4){e.facility=def.facility??'受付';e.minSigns=def.minSigns??1}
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
 else if(phase===4){check(team.picto.filter(p=>p.verifiedBy!==null).length>=(e.minSigns??1)&&LAYOUT_FACILITY_RULES[e.facility??'受付'].cells.includes(team.facilities[e.facility??'受付']),'必要な案内を確認し、指定設備を施設条件に合う区画に配置してください');e.confirmations.push(actor.seat);e.resolved=true}
 else throw Error('追加の描画または支援要請で対応してください');
 if(e.resolved)record(room,actor,'突発イベントの対応を確認','solved');
}
export function shelterApply(room,actor,a){
 const host=()=>check(actor.host,'ホストのみ操作できます');
 const running=()=>check(room.status==='running','ゲームが進行中ではありません');
 const begin=()=>{room.status='running';room.stageAt=room.startedAt=Date.now();if(room.pace==='team')for(const t of room.shelter)t.stageAt=room.startedAt};
 if(a.type==='s-choose-role'){chooseRole(room,actor,a)}
 else if(a.type==='start'){host();check(room.status==='lobby'&&Object.keys(room.players).length===room.teams*room.size,'全席の参加を確認してください');if(room.tutorial){room.status='briefing';room.tutorialReady=[]}else begin()}
 else if(a.type==='s-tutorial-ready'){check(room.status==='briefing'&&!actor.host&&own(room,actor.team,actor.seat),'練習中の参加者のみ操作できます');const key=room.hybrid?actor.team:actor.seat;if(!room.tutorialReady.includes(key))room.tutorialReady.push(key)}
 else if(a.type==='s-start-missions'){host();check(room.status==='briefing','操作練習中のみ開始できます');check(room.tutorialReady.length===(room.hybrid?room.teams:room.teams*room.size)||a.confirm===true,'全員の準備完了を確認してください');begin()}
 else if(a.type==='s-host-team-next'){host();running();check(room.pace==='team'&&!room.pauseAt&&Number.isInteger(a.team)&&a.team>=0&&a.team<room.teams,'進行中のチームを選択してください');advanceTeam(room,room.shelter[a.team],a.stage,a.confirm===true);syncTeamStage(room)}
 else if(a.type==='s-team-next'){running();check(room.pace==='team'&&!actor.host&&own(room,actor.team,actor.seat),'チーム別進行モードの参加者のみ操作できます');check(!room.pauseAt,'先生が一時停止しています');advanceTeam(room,room.shelter[actor.team],a.stage);syncTeamStage(room)}
 else if(a.type==='s-end-teams'){host();running();check(room.pace==='team'&&a.confirm===true,'終了の確認が必要です');for(const t of room.shelter)t.stage=5;syncTeamStage(room)}
 else if(a.type==='next'&&room.pace==='team'){host();running();check(!room.pauseAt,'一時停止中です');const phase=room.stage,targets=room.shelter.filter(t=>t.stage===phase);check(targets.length&&targets.every(t=>a.confirm===true||shelterProgress(room,t.team,phase).done),'未解決の課題があります');for(const t of targets)advanceTeam(room,t,phase,a.confirm===true);syncTeamStage(room)}
 else if(a.type==='next'){host();running();check(a.confirm===true||room.shelter.every(t=>shelterProgress(room,t.team,room.stage).done),'未解決の課題があります');if(room.stage===4)room.status='reflection';else{room.stage++;room.stageAt=Date.now();room.pauseAt=null;room.extraSeconds=0}}
 else if(a.type==='finish'){host();check(room.status==='reflection','振り返りを開始してください');room.status='finished'}
 else if(a.type==='pause'){host();running();if(room.pauseAt===null)room.pauseAt=Date.now();else{const elapsed=Date.now()-room.pauseAt;room.stageAt+=elapsed;if(room.pace==='team')for(const t of room.shelter)if(t.stage<5)t.stageAt+=elapsed;room.pauseAt=null}}
 else if(a.type==='extend'){host();running();if(room.pace==='team'){const ts=room.shelter.filter(t=>t.stage<5);check(ts.some(t=>t.extraSeconds<600),'延長は最大10分です');for(const t of ts)t.extraSeconds=Math.min(600,t.extraSeconds+60);syncTeamStage(room)}else{check(room.extraSeconds<600,'延長は最大10分です');room.extraSeconds+=60}}
 else if(a.type==='event'){host();running();launchIncident(room)}
 else {
  running();check(!actor.host&&own(room,actor.team,actor.seat),'参加者として操作してください');const team=room.shelter[actor.team],seat=actor.seat;
  const current=teamStage(room,team);check(current<5,'チームのゲームは終了しました');const stage=n=>check(current>=n,'まだこのミッションは開始していません');
  const target=()=>check(own(room,actor.team,a.seat),'同じチームの席を選択してください');
  if(a.type==='s-offer-support'){stage(0);check(room.rolePlay,'このルームでは支援提案を使いません');target();const c=team.supportCards?.find(x=>x.id===a.id&&x.owner===seat&&!x.used);
   check(c&&c.target===a.seat&&a.seat!==seat,'その住民の困りごとには合いません。相手ともう一度相談してください');
   check(!c.offer?.accepted,'本人確認済みの支援です');check(methodAllowed(room,seat,a.seat,a.method),'この伝え方では相手に伝わりません。住民役の条件に合う方法を相談してください');
   c.offer={method:a.method,accepted:false};record(room,actor,'支援の提案（'+COMMUNICATION_METHODS[a.method]+'）','event');
  }
  else if(a.type==='s-accept-support'){stage(0);check(room.rolePlay,'このルームでは支援確認を使いません');
   const c=team.supportCards?.find(x=>x.id===a.id&&x.target===seat&&!x.used&&x.offer&&!x.offer.accepted);
   check(c,'本人宛ての支援提案を確認してください');check(a.choice===c.title,'説明と一致しません。相手に別の伝え方で確認しましょう');
   c.offer.accepted=true;record(room,actor,'支援内容を本人が理解・確認','event');
  }
  else if(a.type==='s-link-support'){stage(0);
   const c=team.supportCases?.find(c=>c.seat===seat);check(c&&!c.resolved,'あなたの困りごとは解決済みです');
   const support=team.supportCards.find(x=>x.code===String(a.code??'').trim().toUpperCase());
   check(support&&support.target===seat&&support.owner!==seat,'この支援カードはあなたの困りごとに対応していません。仲間と相談してください');
   check(!room.rolePlay||support.offer?.accepted===true,'仲間からの支援提案と本人の理解確認が必要です');
   check(!support.used&&!c.linked.some(x=>x.owner===support.owner),'同じ仲間の支援はすでに接続済みです');
   support.used=true;c.linked.push({id:support.id,owner:support.owner,title:support.title,detail:support.detail,method:support.offer?.method});
   room.connections.push({stage:0,from:actor.team,to:actor.team,fromSeat:support.owner,toSeat:seat,method:support.offer?.method||'support'});
   if(c.linked.length===c.required){c.resolved=true;team.seen[seat]={by:c.linked[0].owner,method:'support',need:c.need,skill:c.skill};record(room,actor,c.name+'の困りごとを解決（'+c.required+'枚の支援）','solved')}else record(room,actor,'支援カードを接続 '+c.linked.length+'/'+c.required,'connect');
  }
  else if(a.type==='s-seen'){stage(0);check(!team.supportCases,'新しいミッションでは困りごとの支援カードを接続してください');target();check(a.seat!==seat&&a.confirmed===true,'相手と会話して確認してください');if(!team.seen[a.seat]){const p=member(a.seat,room);const code=peerCode(room,a.seat);check(!code||a.code===code,'相手本人のQRまたは接続コードを確認してください');check(['speech','gesture','drawing'].includes(a.method),'伝え合った方法を選択してください');check(a.need===p.need&&a.skill===p.skill,'聞き取り内容が役割カードと一致しません。相手にもう一度確認してください');team.seen[a.seat]={by:seat,method:a.method,need:p.need,skill:p.skill};room.connections.push({stage:0,from:actor.team,to:actor.team,fromSeat:seat,toSeat:a.seat,method:team.seen[a.seat].method});record(room,actor,'安否・協力の確認','connect')}}
  else if(a.type==='s-draw'){stage(1);const p=team.picto[a.index];check(p&&p.owner===seat,'担当のピクトグラムを描いてください');check(!p.verifiedBy&&p.verifiedBy!==0,'確認済みです');check(Array.isArray(a.strokes)&&a.strokes.length>0&&a.strokes.length<=25&&a.strokes.every(s=>Array.isArray(s)&&s.length>=2&&s.every(pt=>Array.isArray(pt)&&pt.length===2&&pt.every(v=>Number.isInteger(v)&&v>=0&&v<=100)))&&a.strokes.reduce((n,s)=>n+s.length,0)<=180,'描画データが不正です');p.strokes=a.strokes;record(room,actor,'ピクトグラムを送信')}
  else if(a.type==='s-guess'){stage(1);const p=team.picto[a.index];check(p&&p.owner!==seat&&p.strokes&&p.verifiedBy===null,'別の住民が意味を確認してください');check(a.label===p.label,'意味が違います。作成者と相談してください');p.verifiedBy=seat;const e=incidentFor(team,1);if(e&&e.index===a.index){e.resolved=true;e.confirmations=[seat];record(room,actor,'追加案内が伝わった！','solved')}else record(room,actor,'案内が伝わった！','solved')}
  else if(a.type==='s-roster'){stage(2);target();check(seat!==a.seat&&team.seen[a.seat],'本人と会話し、安否を確認してください');check(!team.roster[a.seat]?.confirmed,'確認済みです');if(room.rolePlay)check(methodAllowed(room,seat,a.seat,a.method),'住民役の条件に合う伝え方を選び、聞き取りしてください');check(a.fields&&ROSTER_FIELDS.every(k=>RESIDENTS.some(p=>p[k]===a.fields[k])),'架空の選択肢から入力してください');team.roster[a.seat]={fields:Object.fromEntries(ROSTER_FIELDS.map(k=>[k,a.fields[k]])),by:seat,confirmed:false,...(room.rolePlay?{method:a.method}:{})};record(room,actor,'聞き取りを登録')}
  else if(a.type==='s-confirm-roster'){stage(2);const r=team.roster[seat];check(r&&!r.confirmed,'確認待ちの名簿がありません');check(ROSTER_FIELDS.every(k=>r.fields[k]===member(seat,room)[k]),'役割カードと違う項目があります。聞き取り担当に修正を依頼してください');r.confirmed=true;record(room,actor,'名簿を本人確認','solved')}
  else if(a.type==='s-allocate'){stage(3);target();check(!room.rolePlay||a.seat!==seat,'自分の物資は仲間に届けてもらい、本人として受領してください');const r=team.roster[a.seat];check(r?.confirmed,'先に本人確認済みの名簿を作成してください');check(Object.hasOwn(team.stock,a.item)&&available(team,a.item)>0,'在庫が不足しています');check(!team.allocations.some(x=>x.seat===a.seat&&x.item===a.item),'同じ物資は配布済みです');team.allocations.push({seat:a.seat,item:a.item,by:seat,confirmed:false});record(room,actor,'物資を配布')}
  else if(a.type==='s-return'){stage(3);target();const i=team.allocations.findIndex(x=>x.seat===a.seat&&x.item===a.item&&!x.confirmed);check(i>=0,'再配分できません');team.allocations.splice(i,1)}
  else if(a.type==='s-receive'){stage(3);const x=team.allocations.find(x=>x.seat===seat&&x.item===a.item&&!x.confirmed);check(x&&x.item===member(seat,room).need,'本人の必要物資と一致しません。再配分を相談してください');x.confirmed=true;record(room,actor,'本人が物資を受領','solved')}
  else if(a.type==='s-request'){stage(3);const e=incidentFor(team,3),forEvent=e&&!e.resolved&&e.item===a.item;check(Object.hasOwn(team.stock,a.item)&&available(team,a.item)===0&&(!team.requests[a.item]||forEvent||room.scenarioMode&&room.scenarioMode!=='standard'),'不足している物資のみ支援要請できます');check(Object.entries(team.roster).some(([k,r])=>r.confirmed&&r.fields.need===a.item&&!team.allocations.some(x=>x.seat===Number(k)&&x.item===a.item)),'確認済みの未配布ニーズがありません');team.requests[a.item]=(Number(team.requests[a.item])||0)+1;team.stock[a.item]+=2;if(forEvent){e.resolved=true;e.confirmations=[seat]}record(room,actor,forEvent?'突発イベント：支援窓口から物資を受領':'外部支援窓口から物資を受領')}
  else if(a.type==='s-place'){stage(4);target();check(!room.rolePlay||a.seat!==seat,'自分の生活場所は希望を伝え、仲間に配置してもらってください');check(Number.isInteger(a.cell)&&ZONES[a.cell]&&ZONES[a.cell]!=='通路'&&ZONES[a.cell]!=='救護・相談','生活エリアを選択してください');check(team.roster[a.seat]?.confirmed,'名簿を本人確認してください');check((room.layoutVersion<LAYOUT_VERSION||!room.layoutVersion)&&(room.scenarioMode==='standard'||!room.scenarioMode)||Object.entries(team.placements).filter(([k,v])=>Number(k)!==a.seat&&v===a.cell).length<ZONE_CAPACITY[a.cell],'この生活エリアは満員です。別の場所を相談してください');team.placements[a.seat]=a.cell;delete team.agreements[a.seat]}
  else if(a.type==='s-agree'){stage(4);const cell=team.placements[seat];check(Number.isInteger(cell),'生活場所を配置してください');const r=member(seat,room);if(room.layoutVersion>=LAYOUT_VERSION){const q=layoutEvaluation(room,team).residents.find(x=>x.seat===seat);check(q.confirmed,'MISSION 03で名簿を本人確認してください');check(q.appropriate,'生活場所が希望に合っていません。引き継ぎ資料と区画の特徴を確認してください');check(q.supplied,'MISSION 04で必要物資を受領してから合意してください');}else check(r.zone==='共用'||ZONES[cell]===r.zone,'希望する生活場所と異なります。チームで相談してください');team.agreements[seat]=true;record(room,actor,'生活場所を本人確認','solved')}
  else if(a.type==='s-facility'){stage(4);check(FACILITIES.includes(a.facility)&&Number.isInteger(a.cell)&&ZONES[a.cell]&&ZONES[a.cell]!=='通路','通路以外に設備を配置してください');team.facilities[a.facility]=a.cell;if(a.facility===(incidentFor(team,4)?.facility??'受付')&&!LAYOUT_FACILITY_RULES[a.facility].cells.includes(a.cell)&&incidentFor(team,4)?.resolved){incidentFor(team,4).resolved=false;incidentFor(team,4).confirmations=[]}}
  else if(a.type==='s-event'){const phase=a.stage??4;check(Number.isInteger(phase)&&phase>=0&&phase<=4,'ミッションが不正です');stage(phase);resolveIncident(room,actor,team,phase,a)}
  else throw Error('未対応の操作');
 }
 room.revision++;return room;
}
export function shelterView(room,actor){
 const host=!!actor.host,shared=!!actor.shared,ownTeam=host?null:room.shelter[actor.team],current=host?room.stage:teamStage(room,ownTeam);
 const roleChoices=room.status==='lobby'&&room.roleMode==='choice'&&!host&&!shared?ownTeam.roles.map((role,i)=>({role,name:RESIDENTS[role].name,age:RESIDENTS[role].age,language:RESIDENTS[role].language,available:!ownTeam.roleClaims[actor.team*room.size+i]||i===actor.seat%room.size,own:i===actor.seat%room.size})):undefined;
 const teamView=t=>{const copy=clone(t);if(room.layoutVersion>=LAYOUT_VERSION&&teamStage(room,t)>=4)copy.layoutPlan=layoutEvaluation(room,t);if(room.rolePlay&&copy.supportCards){copy.supportOffers=copy.supportCards.filter(c=>c.offer&&!c.used&&(host||shared||c.target===actor.seat)).map(c=>({id:c.id,owner:c.owner,target:c.target,method:c.offer.method,accepted:c.offer.accepted,choices:c.offer.accepted?[]:c.choices}));}if(shared){delete copy.peerCodes;copy.supportCards=room.rolePlay?copy.supportCards.map(({code,target,choices,...c})=>c):[]}else if(!host){delete copy.roles;delete copy.roleClaims;delete copy.peerCodes;if(copy.supportCases){copy.supportCases=copy.supportCases.map(c=>c.seat===actor.seat||c.resolved||['reflection','finished'].includes(room.status)?c:{seat:c.seat,required:c.required,linkedCount:c.linked.length,resolved:false});copy.supportCards=room.status==='lobby'&&room.roleMode==='choice'?[]:copy.supportCards.filter(c=>c.owner===actor.seat).map(({target,choices,code,...c})=>({...c,...(!room.rolePlay||c.offer?.accepted?{code}:{})}))}}copy.picto=copy.picto.map(p=>({...p,label:host||shared||p.owner===actor.seat||p.verifiedBy!==null?p.label:undefined}));return copy};
 return {version:2,rolePlay:room.rolePlay===true,tutorial:room.tutorial===true,tutorialReady:room.tutorialReady||[],pace:room.pace||'host',roleMode:room.roleMode||'auto',roleChoices,roleChosen:!!ownTeam?.roleClaims?.[actor.seat],teamStages:room.pace==='team'?room.shelter.map(t=>t.stage):undefined,layoutVersion:room.layoutVersion||1,mode:'shelter',hybrid:!!room.hybrid,teamKeys:host?room.teamKeys:undefined,scenarioMode:room.scenarioMode||'standard',eventVariants:host?room.eventVariants:undefined,id:room.id,teams:room.teams,size:room.size,stage:Math.min(current,4),status:!host&&room.pace==='team'&&current===5&&room.status==='running'?'reflection':room.status,revision:room.revision,startedAt:room.startedAt,stageAt:!host&&room.pace==='team'?ownTeam.stageAt:room.stageAt,pauseAt:room.pauseAt,extraSeconds:!host&&room.pace==='team'?ownTeam.extraSeconds:room.extraSeconds,players:Object.values(room.players).map(({token,...p})=>p),actor:host?{host:true}:{seat:actor.seat,team:actor.team,name:actor.name,shared},resident:host?undefined:member(actor.seat,room),peerCode:host?undefined:peerCode(room,actor.seat),shelter:host?room.shelter.map(teamView):[teamView(room.shelter[actor.team])],missions:SHELTER_STAGES.map((_,s)=>room.shelter.map(t=>shelterProgress(room,t.team,s))),connections:room.connections,events:INCIDENTS.map((d,i)=>({stage:i,id:incidentDefinition(i,room.eventVariants?.[i]).id,title:incidentDefinition(i,room.eventVariants?.[i]).title,teams:(host?room.shelter:[room.shelter[actor.team]]).filter(t=>incidentFor(t,i)).map(t=>({team:t.team,resolved:!!incidentFor(t,i).resolved}))})).filter(e=>e.teams.length),log:host?room.log:room.log.filter(l=>l.text.startsWith('TEAM '+String.fromCharCode(65+actor.team)+'｜')),cards:[]};
}
