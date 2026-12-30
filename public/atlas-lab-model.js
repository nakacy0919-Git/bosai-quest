// Interactive lab data are derived from the existing dated Atlas exhibits.
// No interpolated observations, made-up regional frequencies, or live warnings.
import {STAT_EXHIBITS, STAT_SOURCES} from './atlas-statistics.js?v=20261229observatory';
import {ATLAS_STATS, ATLAS_SOURCES, REGION_ROWS} from './atlas-data.js?v=20261229atlas';
const pair=(ja,en)=>[ja,en];
const fromStat=id=>{const c=STAT_EXHIBITS.find(c=>c.id===id);if(!c)throw new Error('Unknown exhibit: '+id);return {...c,sourceLinks:c.sources.map(key=>STAT_SOURCES[key]),kind:c.chartType==='line'?'time':'category'}};
const fromPopulation=(id,title,rows,kind,source,period)=>({id,title,rows,kind,unit:pair('人','people'),period,note:pair('在留外国人の時点値。国籍と使用言語は同一ではありません。','Foreign resident counts at the published dates. Nationality does not identify language.'),sourceLinks:[ATLAS_SOURCES[source]]});
const p=ATLAS_STATS.residents;
export const LAB_DATA={
  ...Object.fromEntries(STAT_EXHIBITS.map(c=>[c.id,fromStat(c.id)])),
  trend:fromPopulation('trend',pair('在留外国人数の推移','Foreign residents over time'),p.history.map(([date,n])=>[date,date,n]),'time','residents26',pair('2012年末〜2026年6月末','End-2012 to June 2026')),
  prefecture:fromPopulation('prefecture',pair('都道府県別の在留外国人数','Foreign residents by prefecture'),REGION_ROWS,'category','prefectures26',pair('2026年6月末・6都府県','June 2026 · 6 prefectures')),
  nationality:fromPopulation('nationality',pair('国籍・地域別人数（抜粋）','Residents by nationality (selected)'),p.nationality,'category','residents26',pair('2026年6月末','June 2026'))
};
export const LAB_MODES=[
  {id:'quake',name:pair('地震','Earthquakes'),icon:'⌁',sector:'hazards',metrics:['eq-felt','eq-strong','eq-m6']},
  {id:'weather',name:pair('気象・水害','Weather & floods'),icon:'☂',sector:'weather-data',metrics:['flood-loss','rain50','rain-growth','heat-years','flood-buildings']},
  {id:'fire',name:pair('火災','Fire'),icon:'♨',sector:'hazards',metrics:['fire-total','fire-types','fire-home','alarm-regions','alarm-compliance']},
  {id:'preparedness',name:pair('家庭の備え','Preparedness'),icon:'⌂',sector:'prepare-data',metrics:['home-stock','home-quake','home-weather']},
  {id:'school',name:pair('学校・避難所','Shelters'),icon:'▦',sector:'shelter-data',metrics:['schools-cooling','schools-facilities','schools-designated','schools-power','schools-toilet','schools-water']},
  {id:'inclusion',name:pair('多文化共生','Inclusion'),icon:'◎',sector:'info',metrics:['trend','prefecture','nationality']},
  {id:'simulation',name:pair('備蓄シミュレーター','Supply simulator'),icon:'▣',sector:'prepare-data',metrics:[]}
];
export const initialLabState=()=>({mode:'quake',metric:'eq-felt',selection:2,comparison:0,people:4,days:3,water:3,meals:3,stockWater:20,stockMeals:18});
export function selectMode(state,modeId){
 const mode=LAB_MODES.find(m=>m.id===modeId);if(!mode)return state;
 state.mode=mode.id;if(mode.metrics.length)selectMetric(state,mode.metrics[0]);return state;
}
export function selectMetric(state,id){
 const mode=LAB_MODES.find(m=>m.id===state.mode);
 if(!mode?.metrics.includes(id))return state;
 state.metric=id;state.selection=LAB_DATA[id].rows.length-1;state.comparison=0;return state;
}
export const clampIndex=(data,index)=>Math.min(data.rows.length-1,Math.max(0,Math.round(Number(index)||0)));
export function comparisonValues(data,a,b){
 const first=data.rows[clampIndex(data,a)],second=data.rows[clampIndex(data,b)];
 const delta=Math.round((second[2]-first[2])*10000)/10000;
 return {first,second,delta,ratio:first[2]===0?null:second[2]/first[2],percentPoints:data.unit[0]==='%'};
}
export const SIM_LIMITS={people:[1,30,1],days:[1,14,1],water:[0.5,5,.5],meals:[1,5,1],stockWater:[0,500,1],stockMeals:[0,500,1]};
export function updateSimulation(state,key,value){
 if(!Object.hasOwn(SIM_LIMITS,key))return state;
 const [min,max,step]=SIM_LIMITS[key],v=Number(value);if(!Number.isFinite(v))return state;
 state[key]=Math.min(max,Math.max(min,Math.round(v/step)*step));return state;
}
export function simulationTotals(state){
 const water=state.people*state.days*state.water,meals=state.people*state.days*state.meals;
 return {water,meals,waterGap:Math.max(0,water-state.stockWater),mealGap:Math.max(0,meals-state.stockMeals),waterCoverage:Math.min(1,state.stockWater/water),mealCoverage:Math.min(1,state.stockMeals/meals)};
}
