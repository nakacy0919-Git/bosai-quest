import {STAT_SECTORS} from './atlas-statistics.js?v=20261229observatory';
// Read-only learning exhibits. No player identities, room state or answer keys.
import {BANK,TOPICS,plain,hasTranslation} from './quiz-bank.js?v=20261229atlas';
import {SHELTER_STAGES,RESIDENTS,PICTOS,STOCK} from './shelter.js';
const bi=(ja,en)=>[ja,en];
const missionText=[
 [bi('仲間を探し、必要な支援をつなぐ','Find neighbors and connect support'),bi('それぞれの困りごとを聞き、相談して支援を届ける。','Ask about individual needs and connect appropriate support.'),'communication'],
 [bi('ピクトグラムで伝える','Communicate with pictograms'),bi('文字や音声だけに依存せず、絵で伝え合う。','Use visual communication instead of relying only on written or spoken language.'),'maps'],
 [bi('住民の情報を集める','Collect resident information'),bi('本人が伝えたい情報を確認し、支援に必要な範囲で共有する。','Confirm what each person wants to share and use only information needed for assistance.'),'shelter'],
 [bi('必要な物資を届ける','Deliver needed supplies'),bi('在庫と住民の希望を照らし合わせ、限られた物資を相談して配る。','Discuss limited supplies in relation to residents’ needs.'),'support'],
 [bi('誰も取り残さない避難所','Build an inclusive shelter'),bi('生活空間・設備・通路・本人の希望を考え、チームで配置する。','Plan living spaces, facilities, pathways and residents’ preferences together.'),'shelter']
];
const stageIds=['neighbors','picto','roster','supplies','layout'];
export const MISSION_EXHIBITS=missionText.map(([title,question,topic],i)=>({
 id:'mission-'+stageIds[i],group:'mission',title,question,topic,mission:i+1,
 photo:['detail-5','detail-5','detail-5','places-4','places-3'][i],
 detail:bi('BOSAI QUESTのミッション '+(i+1)+'。架空の住民の立場になり、情報を確認して助け合う練習です。答えの公開ではなく、活動の目的を紹介します。','BOSAI QUEST mission '+(i+1)+'. Practice sharing information and helping fictional residents. This exhibit explains the learning goal without revealing solutions.')
}));
MISSION_EXHIBITS.push(
 {id:'mission-residents',group:'mission',title:bi('架空の住民プロフィール','Fictional resident profiles'),question:bi('さまざまな背景を持つ住民。','Meet fictional residents with diverse backgrounds.'),topic:'communication',catalog:'residents',quizCount:RESIDENTS.length,icon:'◎'},
 {id:'mission-stock',group:'mission',title:bi('支援物資ライブラリー','Relief supplies library'),question:bi('避難生活を支える物資の種類。','Explore the types of supplies used in the exercise.'),topic:'support',catalog:'stock',quizCount:Object.keys(STOCK).length,icon:'✚'},
 {id:'mission-pictos',group:'mission',title:bi('ピクトグラムライブラリー','Pictogram library'),question:bi('誰にも伝わる案内を考える。','Think about accessible signs for everyone.'),topic:'maps',catalog:'pictos',quizCount:PICTOS.length,icon:'◇'}
);
export const CATALOGS={residents:RESIDENTS.map(r=>[r.name,r.language,r.skill]),stock:Object.keys(STOCK),pictos:PICTOS};
export const LIBRARY_EXHIBITS=TOPICS.map(t=>({
 id:'library-'+t.id,group:'library',title:bi(plain(t.label),({prepare:'Everyday preparedness',quake:'Earthquakes, tsunami & fire',weather:'Severe weather & evacuation',communication:'Communication & inclusion',shelter:'Shelters & shared living',support:'Supplies & food',maps:'Maps & signs',health:'Health & hygiene',town:'Disaster-ready town',global:'Multilingual alerts & data',recovery:'Recovery & community'})[t.id]),
 question:bi(plain(t.desc),'Explore the learning questions in this topic.'),topic:t.id,quizCount:BANK.filter(q=>q.topic===t.id).length,icon:t.icon
}));
export const GAME_COUNTS=Object.freeze({missions:SHELTER_STAGES.length,residents:RESIDENTS.length,pictograms:PICTOS.length,stock:Object.keys(STOCK).length,questions:BANK.length,topics:TOPICS.length});
export const SECTORS=[
 {id:'parks',label:bi('防災公園','Disaster parks'),ids:['bench','toilet','pergola','play','solar','lawn']},
 {id:'town',label:bi('まちの防災','Resilient town'),ids:['cistern','school','road','retention']},
 {id:'data',label:bi('統計データ','Data observatory'),ids:['trend','nationality','prefecture','downloads','languages']},
 {id:'info',label:bi('多言語・情報','Alerts & inclusion'),ids:['tips','language','171']},
 {id:'mission',label:bi('72時間ミッション','72-hour missions'),ids:MISSION_EXHIBITS.map(c=>c.id)},
 {id:'library',label:bi('知識ライブラリー','Knowledge library'),ids:LIBRARY_EXHIBITS.map(c=>c.id)},
 ...STAT_SECTORS
];
export function relatedQuestion(c, offset=0, language='ja'){
 const topic=c.topic??(c.group==='town'?'town':'global');
 const candidates=BANK.filter(q=>q.topic===topic);
 const translated=language==='ja'?candidates:candidates.filter(q=>hasTranslation(q.id));
 const eligible=translated.length?translated:candidates;
 const exact=eligible.filter(q=>c.sources?.includes(q.source));
 const list=exact.length?exact:eligible;
 return list.length?list[offset%list.length]:null;
}
