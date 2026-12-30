import test from 'node:test';
import assert from 'node:assert/strict';
import {LAB_DATA,LAB_MODES,initialLabState,selectMode,selectMetric,clampIndex,comparisonValues,updateSimulation,simulationTotals} from '../public/atlas-lab-model.js';
import {STAT_EXHIBITS} from '../public/atlas-statistics.js';
import {ATLAS_STATS,REGION_ROWS} from '../public/atlas-data.js';
test('interactive data lab reuses exact exhibit rows, units, dates and source URLs',()=>{
 const ids=LAB_MODES.flatMap(m=>m.metrics);assert.equal(ids.length,25);assert.equal(new Set(ids).size,ids.length);
 for(const id of ids){const d=LAB_DATA[id];assert(d.rows.length>=2);assert(d.rows.every(r=>r[0]&&r[1]&&Number.isFinite(r[2])));assert(d.unit[0]&&d.period[0]);assert(d.sourceLinks.every(s=>s?.url?.startsWith('https://')));const original=STAT_EXHIBITS.find(c=>c.id===id);if(original){assert.deepEqual(d.rows,original.rows);assert.deepEqual(d.period,original.period);assert.deepEqual(d.unit,original.unit)}}
 assert.deepEqual(LAB_DATA.trend.rows.map(r=>[r[0],r[2]]),ATLAS_STATS.residents.history);
 assert.deepEqual(LAB_DATA.prefecture.rows,REGION_ROWS);
});
test('the selected mode always resets metric and comparison to valid discrete observations',()=>{
 const state=initialLabState();
 for(const m of LAB_MODES){selectMode(state,m.id);assert.equal(state.mode,m.id);for(const id of m.metrics){selectMetric(state,id);assert.equal(state.metric,id);assert.equal(state.selection,LAB_DATA[id].rows.length-1);assert.equal(state.comparison,0);assert.equal(clampIndex(LAB_DATA[id],-10),0);assert.equal(clampIndex(LAB_DATA[id],9999),LAB_DATA[id].rows.length-1)}}
});
test('comparison calculations distinguish percentages from counts and never divide by zero',()=>{
 const c=comparisonValues(LAB_DATA['eq-felt'],0,2);assert.equal(c.first[2],1964);assert.equal(c.second[2],3678);assert.equal(c.delta,1714);assert.equal(c.percentPoints,false);
 const q=comparisonValues(LAB_DATA['home-stock'],0,1);assert.equal(q.delta,-10);assert.equal(q.percentPoints,true);
 const z=comparisonValues({rows:[['a','a',0],['b','b',1]],unit:['回','events']},0,1);assert.equal(z.ratio,null);
});
test('simulation honors editable assumptions, bounded values and nonnegative gaps',()=>{
 const state=initialLabState();assert.deepEqual(simulationTotals(state),{water:36,meals:36,waterGap:16,mealGap:18,waterCoverage:20/36,mealCoverage:.5});
 updateSimulation(state,'people',10);updateSimulation(state,'days',5);updateSimulation(state,'water',2.5);updateSimulation(state,'meals',2);
 assert.equal(simulationTotals(state).water,125);assert.equal(simulationTotals(state).meals,100);
 updateSimulation(state,'stockWater',9999);assert.equal(state.stockWater,500);assert.equal(simulationTotals(state).waterGap,0);assert.equal(simulationTotals(state).waterCoverage,1);
 updateSimulation(state,'days',0);assert.equal(state.days,1);updateSimulation(state,'days',NaN);assert.equal(state.days,1);
});
