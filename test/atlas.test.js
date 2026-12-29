import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {GALLERY,REGION_ROWS,ATLAS_SOURCES,ATLAS_STATS} from '../public/atlas-data.js';
import {BANK,TOPICS,pool,localizeQuestion,hasTranslation} from '../public/quiz-bank.js';
test('atlas cards are bilingual, linked to verified sources and images, and correctly grouped',()=>{
 assert.equal(GALLERY.length,18);assert.equal(new Set(GALLERY.map(c=>c.id)).size,18);
 for(const c of GALLERY){
  assert(['town','info','data'].includes(c.group));assert.equal(c.title.length,2);assert.equal(c.question.length,2);
  for(const s of c.sources)assert.match(ATLAS_SOURCES[s].url,/^https:\/\//);
  if(c.photo && c.photo!=='number'){assert.match(c.photo,/^(places|detail)-[0-5]$/);const f=c.photo.startsWith('places')?'atlas-places.webp':'atlas-details.webp';assert(existsSync(new URL('../public/assets/'+f,import.meta.url)))}
  if(!c.chart)for(const k of ['normal','emergency','action'])assert.equal(c[k].length,2);
 }
});
test('published snapshots use distinct dates and denominators',()=>{
 const {residents,app}=ATLAS_STATS;
 assert.equal(residents.total,4281026);assert.equal(residents.history.at(-1)[1],residents.total);
 assert.equal(residents.total-residents.previous,155631);assert.equal(residents.growth,3.8);
 assert.equal(app.downloadsApprox,1980000);assert.equal(app.languageNames.length,15);
 assert.notEqual(residents.asOf,app.asOf);assert.equal(REGION_ROWS.find(r=>r[1]==='Aichi')[2],residents.aichi);
 assert(residents.nationality.reduce((a,b)=>a+b[2],0)<residents.total);
});
test('each new topic offers five basic and five advanced questions in all five quiz languages',()=>{
 for(const topic of ['town','global']){
  assert(TOPICS.some(t=>t.id===topic));
  for(const level of ['basic','advanced']){const p=pool(level,[topic],'multi');assert.equal(p.length,5);assert(p.every(q=>hasTranslation(q.id)));for(const q of p)for(const l of ['en','zh','pt','vi'])assert.notEqual(localizeQuestion(q,l).prompt,q.prompt)}
 }
 assert.equal(BANK[155].id,'bq156');assert.equal(BANK[156].id,'bq157');
});
import {MISSION_EXHIBITS,LIBRARY_EXHIBITS,SECTORS,GAME_COUNTS,CATALOGS,relatedQuestion} from '../public/atlas-room.js';
test('six directions cover every unique exhibit including game catalogs and quiz topics',()=>{
 const all=[...GALLERY,...MISSION_EXHIBITS,...LIBRARY_EXHIBITS];
 assert.equal(all.length,37);assert.equal(SECTORS.length,6);
 assert.deepEqual(SECTORS.flatMap(s=>s.ids).sort(),all.map(c=>c.id).sort());
 assert.equal(GAME_COUNTS.questions,BANK.length);assert.equal(GAME_COUNTS.topics,TOPICS.length);
 assert.equal(GAME_COUNTS.residents,CATALOGS.residents.length);
 for(const c of all)assert(relatedQuestion(c));
});
