import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRoom,apply,view,actorFor} from '../public/engine.js';
import {reviewRoom,reviewApply,reviewView,jumpTo,demoMission} from '../public/review-model.js';
import {shelterProgress,layoutEvaluation,LAYOUT_FACILITY_RULES,ZONES,ZONE_CAPACITY,RESIDENTS,residentAt} from '../public/shelter.js';
import {renderShelter,shelterClick} from '../public/shelter-ui.js';
const host={host:true},act=(r,s,a)=>apply(r,actorFor(r,'demo-seat-'+s),a);
const correct=(r,s)=>ZONES.findIndex((z,i)=>z===residentAt(r,s).zone&&Object.entries(r.shelter[Math.floor(s/r.size)].placements).filter(([k,v])=>Number(k)!==s&&v===i).length<ZONE_CAPACITY[i]);
const place=(r,s,cell=correct(r,s))=>act(r,s,{type:'s-place',seat:s,cell});
test('mission 05 requires evidence, all six correctly placed facilities, two signs and individual agreement',()=>{
 const r=reviewRoom({teams:2,size:3});jumpTo(r,4);const t=r.shelter[0];
 assert.equal(shelterProgress(r,0,4).required,r.size+7);
 assert.equal(layoutEvaluation(r,t).signsReady,true);
 place(r,0,0);assert.throws(()=>act(r,0,{type:'s-agree'}),/希望/);assert.equal(layoutEvaluation(r,t).residents[0].appropriate,false);
 for(let s=0;s<r.size;s++){place(r,s);act(r,s,{type:'s-agree'})}
 for(const name of ['受付','救護・相談'])act(r,0,{type:'s-facility',facility:name,cell:LAYOUT_FACILITY_RULES[name].cells[0]});
 assert(!shelterProgress(r,0,4).done,'two facilities are no longer sufficient');
 for(const [facility,rule] of Object.entries(LAYOUT_FACILITY_RULES))act(r,0,{type:'s-facility',facility,cell:rule.cells[0]});
 assert(shelterProgress(r,0,4).done);
 act(r,0,{type:'s-facility',facility:'食事配布',cell:1});assert(!shelterProgress(r,0,4).done);assert.equal(layoutEvaluation(r,t).facilityCount,5);
 act(r,0,{type:'s-facility',facility:'食事配布',cell:6});assert(shelterProgress(r,0,4).done);
 place(r,0,6);assert(!shelterProgress(r,0,4).done,'moving even to another acceptable place requires new consent');act(r,0,{type:'s-agree'});assert(shelterProgress(r,0,4).done);
 assert.throws(()=>place(r,0,2),/生活エリア/);assert.throws(()=>act(r,0,{type:'s-facility',facility:'受付',cell:7}),/通路/);
 assert.throws(()=>act(r,0,{type:'s-place',seat:3,cell:1}),/同じチーム/);
});
test('missing roster, supplies and drawings are explained and cannot be bypassed',()=>{
 const r=reviewRoom({teams:2,size:2});reviewApply(r,'host',{type:'start'});
 for(let i=0;i<4;i++)reviewApply(r,'host',{type:'next',confirm:true});
 const t=r.shelter[0],p=reviewView(r,'seat:0'),plan=p.shelter[0].layoutPlan;
 assert.equal(plan.residents[1].note,undefined);assert.equal(plan.signsReady,false);
 assert.throws(()=>place(r,0),/名簿/);
 assert.doesNotMatch(JSON.stringify(plan),/余震/);
 const html=renderShelter(p,{seat:0,playerTab:'mission'});assert.match(html,/住民名簿・物資資料/);assert.match(html,/設備の条件/);assert.match(html,/MISSION 03・04/);assert.match(html,/MISSION 02/);
 let modal='';shelterClick({dataset:{sAct:'layout-residents'}},{state:p,seat:0,readOnly:false,openModal:x=>{modal=x}});assert.match(modal,/本人確認待ち/);assert.doesNotMatch(modal,/横になって休める/);
 demoMission(r);assert(shelterProgress(r,0,4).done);
 const after=reviewView(r,'seat:0');assert.equal(after.shelter.length,1);assert(after.shelter[0].layoutPlan.complete);
 const updated=renderShelter(after,{seat:0,playerTab:'mission'});assert.match(updated,/基本条件達成/);assert.match(updated,/正面入口/);assert.match(updated,/物資搬入口/);assert.match(updated,/非常口/);assert.match(updated,/data-board-item="resident"/);
 shelterClick({dataset:{sAct:'layout-residents'}},{state:after,seat:0,readOnly:false,openModal:x=>{modal=x}});assert.match(modal,/受領済み/);assert.match(modal,/本人からの生活場所の希望/);
});
test('resident consent verifies received supplies and zone capacities in fixed scenarios',()=>{
 const r=reviewRoom({teams:2,size:5});jumpTo(r,3);reviewApply(r,'host',{type:'next',confirm:true});place(r,0);
 assert.throws(()=>act(r,0,{type:'s-agree'}),/必要物資/);
 // Fill two-place entry area provisionally: the third resident must be refused even in standard mode.
 place(r,1,0);place(r,2,0);assert.throws(()=>place(r,3,0),/満員/);
 demoMission(r);assert(shelterProgress(r,0,4).done);
});
test('legacy active room keeps the former two-equipment completion criteria',()=>{
 const r=reviewRoom({teams:2,size:2});delete r.layoutVersion;jumpTo(r,4);for(let s=0;s<r.size;s++){place(r,s);act(r,s,{type:'s-agree'})}
 act(r,0,{type:'s-facility',facility:'受付',cell:0});act(r,0,{type:'s-facility',facility:'救護・相談',cell:8});
 assert(shelterProgress(r,0,4).done);assert.equal(reviewView(r,'seat:0').layoutVersion,1);assert.equal(reviewView(r,'seat:0').shelter[0].layoutPlan,undefined);
});
test('all 2–6 player sizes and practice modes are solvable, including shared paper devices',()=>{
 for(const hybrid of [false,true])for(const scenarioMode of ['standard','varied','challenge'])for(let size=2;size<=6;size++){
  const r=reviewRoom({teams:3,size,hybrid,scenarioMode});jumpTo(r,4);demoMission(r);assert(r.shelter.every(t=>layoutEvaluation(r,t).complete));reviewApply(r,'host',{type:'next'});assert.equal(r.status,'reflection');
 }
});
