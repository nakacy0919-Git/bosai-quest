import {BANK} from "./scenarios.js?v=20261222d";
import {PROFILES,roleMethods,roleRule} from "./roleplay.js?v=20261222d";
export const STAGES=[
{name:"発災・安全確保",en:"EARTHQUAKE",time:"00:00",end:"01:00",minutes:8,scene:0,brief:"揺れが収まった架空の状況。住民の声を聞き、正確な情報を届けよう。"},
{name:"避難・情報共有",en:"EVACUATION",time:"01:00",end:"06:00",minutes:10,scene:1,brief:"地図・施設・住民の希望を照合し、確認済みの案内をつなごう。"},
{name:"避難所・課題解決",en:"SHELTER",time:"06:00",end:"72:00",minutes:17,scene:2,brief:"本人の希望、物資、施設、支援窓口を組み合わせ、生活課題を解決しよう。"}
].map((stage,i)=>({...stage,missions:BANK[i].map((m,j)=>{const p=PROFILES[i][j];return {...m,profile:{...p,rule:roleRule(p),methods:roleMethods(p)},clues:m.clues.map((c,k)=>k===3?'本人確認｜'+p.prompt:c)}})}));
export const ROLES=["問題・ニーズ","情報伝達","地域・施設","物資・支援","確認・連携","追加情報"];
export const SOURCES=[
 ["気象庁｜地震から身を守るために","https://www.jma.go.jp/jma/kishou/know/jishin/jishin_bosai/index.html"],
 ["気象庁｜緊急地震速報・津波警報の多言語辞書","https://www.jma.go.jp/jma/kishou/know/jishin/tagengo/tagengo.html"],
 ["防災情報｜避難場所に関すること","https://www.bousai.go.jp/taisaku/hinanbasyo.html"],
 ["防災情報｜避難所の生活環境対策","https://www.bousai.go.jp/taisaku/hinanjo/"],
 ["CLAIR｜多言語指さしボード","https://www.clair.or.jp/j/multiculture/tagengo/yubisashi.html"]
];
export const TEAM_COLORS=["#55b7ff","#f4ae4b","#43d9a3","#e483cb","#ae9cff"];

export const scenarioIndex=(teams,mission,pack=0)=>mission%teams+5*(Math.floor(mission/teams)||pack);
export const scenario=(stage,teams,mission,pack=0)=>STAGES[stage].missions[scenarioIndex(teams,mission,pack)];
