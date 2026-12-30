import test from 'node:test';
import assert from 'node:assert/strict';
import {ROOM_SECTORS,geometry,planeMatrix,chartData,angleText,PANORAMA_STOPS} from '../public/atlas-panorama.js';
import {STAT_EXHIBITS} from '../public/atlas-statistics.js';
import {GALLERY} from '../public/atlas-data.js';
import {JAPAN_RINGS} from '../public/atlas-japan.js';
test('panorama preserves the original nine rooms and adds a tenth mitigation room',()=>{
 assert.equal(ROOM_SECTORS.length,10);
 assert.equal(new Set(ROOM_SECTORS.slice(0,9).flatMap(s=>s.ids)).size,114);
 assert.equal(ROOM_SECTORS[9].id,'mitigation');
 assert.equal(new Set(ROOM_SECTORS.flatMap(s=>s.ids)).size,150);
 assert.equal(ROOM_SECTORS[2].id,'data');
 assert.equal(angleText(0),'000°');assert.equal(angleText(8),'288°');assert.equal(angleText(9),'324°');
});
test('perspective projection preserves joined wall edges and actual depth from both sides',()=>{
 for(const [w,h] of [[1680,945],[1024,768],[390,844],[1366,768]]){
  const {points}=geometry(w,h);
  assert.equal(points.length,7);
  assert(points[0].top<points[2].top);assert(points[6].top<points[3].top);
  assert(points[0].bottom>points[2].bottom);assert(points[6].bottom>points[3].bottom);
  for(let i=0;i<6;i++){
   const l=points[i],r=points[i+1],p=planeMatrix(l,r),m=p.matrix.slice(9,-1).split(',').map(Number);
   assert(p.width>0&&p.height>0);assert.equal(m.length,16);assert(m.every(Number.isFinite));
   const proj=(x,y)=>[(m[0]*x+m[4]*y+m[12])/(m[3]*x+m[7]*y+m[15]),(m[1]*x+m[5]*y+m[13])/(m[3]*x+m[7]*y+m[15])];
   for(const [x,y,tx,ty] of [[0,0,l.x,l.top],[0,p.height,l.x,l.bottom],[p.width,0,r.x,r.top],[p.width,p.height,r.x,r.bottom]]){
    const [a,b]=proj(x,y);assert(Math.abs(a-tx)<.02);assert(Math.abs(b-ty)<.02);
   }
  }
  assert.equal(PANORAMA_STOPS.length,7);
 }
});
test('live graphics derive actual statistical records, not mock numbers',()=>{
 for(const c of STAT_EXHIBITS){for(const lang of ['ja','en']){const d=chartData(c,lang);assert.equal(d.rows.length,c.rows.length);assert.deepEqual(d.rows.map(r=>r[1]),c.rows.map(r=>r[2]));assert(d.unit&&d.period)}}
 assert.equal(chartData(STAT_EXHIBITS.find(c=>c.id==='eq-felt'),'ja').rows.at(-1)[1],4456);
 assert.equal(chartData(GALLERY.find(c=>c.id==='trend'),'en').rows.at(-1)[1],4281026);
 assert(JAPAN_RINGS.length>20);assert(JAPAN_RINGS.every(r=>r.length>=4&&r.every(([x,y])=>x>=122&&x<=147&&y>=24&&y<=46)));
});
import {records} from '../public/atlas-archive.js';
test('archive preserves both collections and all reference links use HTTPS',()=>{
 assert.equal(records.length,55);
 assert.equal(new Set(records.map(c=>c.topic)).size,19);
 assert.deepEqual(ROOM_SECTORS[8].ids,records.map(c=>c.id));
 for(const m of JSON.stringify(records).matchAll(/"出典URL":"([^"]+)"/g))assert.equal(new URL(m[1]).protocol,'https:');
});

import {VOL4_EXHIBITS,series,vol4Detail} from '../public/atlas-vol4.js';
test('Vol.4 retains all 16 source series and missing values, with all rooms accessible',()=>{assert.equal(VOL4_EXHIBITS.length,16);assert.equal(series[0].datasets.shindo_5_lower_plus[2],null);assert.equal(series[4].datasets.diff_2026_minus_2025[1],-13165);assert(!ROOM_SECTORS.some(s=>s.id==='mission'));for(const v of VOL4_EXHIBITS){assert(ROOM_SECTORS.some(s=>s.ids.includes(v.id)));const html=vol4Detail(v,'ja');assert(html.includes('原典未照合'));assert(html.includes('https://'));assert(!html.includes('NaN'));}});

test('Vol.4 shows average legend and dashed baseline only when real normal values exist',()=>{
 const earthquake=VOL4_EXHIBITS.find(c=>c.id==='v4_earthquakes_annual');
 const typhoons=VOL4_EXHIBITS.find(c=>c.id==='v4_typhoons_annual');
 assert(!vol4Detail(earthquake,'ja').includes('破線：平年値'));
 const html=vol4Detail(typhoons,'ja');assert(html.includes('破線：平年値'));assert(html.includes('stroke-dasharray'));
});
