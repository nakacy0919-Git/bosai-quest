import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,statSync} from 'node:fs';
import {MITIGATION_EXHIBITS,MITIGATION_COUNTS,MITIGATION_TOPICS,mediaUrl,thumbnailUrl,photoUrl} from '../public/atlas-mitigation.js';
import {mitigationCard,mitigationDetail,mitigationRoom} from '../public/atlas-mitigation-view.js';
test('mitigation has six topics, 36 unique sourced bilingual exhibits, 7 licensed photographs and 29 videos',()=>{
 assert.deepEqual(MITIGATION_COUNTS,{photos:7,videos:29});
 assert.equal(new Set(MITIGATION_EXHIBITS.map(c=>c.id)).size,36);
 assert.equal(new Set(MITIGATION_EXHIBITS.map(c=>c.topic)).size,6);
 assert.equal(MITIGATION_TOPICS.length,6);
 const videos=new Set();
 for(const c of MITIGATION_EXHIBITS){
  for(const k of ['title','question','summary','action','publisher'])assert(c[k].length===2&&c[k].every(Boolean),c.id+' '+k);
  assert.equal(new URL(c.source).protocol,'https:');
  if(c.media.kind==='photo'){
   const f=new URL('../public/'+photoUrl(c),import.meta.url);
   assert(existsSync(f)&&statSync(f).size>1000);
   for(const k of ['original','license'])assert.equal(new URL(c.media[k]).protocol,'https:');
   assert(c.media.author&&c.media.rights&&c.media.date);
  }else{
   assert.match(mediaUrl(c),/^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/);
   assert.match(thumbnailUrl(c),/^https:\/\/i\.ytimg\.com\/vi\//);
   videos.add(c.media.video);
  }
  for(const lang of ['ja','en']){
   const detail=mitigationDetail(c,lang);assert(detail.includes(c.source));
   assert(!detail.includes('<iframe'));assert(!detail.includes('autoplay'));
   assert(mitigationCard(c,lang).includes('data-card="'+c.id+'"'));
   if(c.media.kind==='video')assert(detail.includes('data-mit-play="'+c.media.video+'"'));
   else assert(detail.includes(c.media.license));
  }
 }
 assert.equal(videos.size,29);
});
test('mitigation room features clickable exhibits and six topic filters',()=>{
 for(const lang of ['ja','en']){
  const html=mitigationRoom(MITIGATION_EXHIBITS,lang);
  assert.equal((html.match(/data-card=/g)||[]).length,6);
  assert.equal((html.match(/data-mit-topic=/g)||[]).length,6);
  assert(html.includes('data-sector-list="mitigation"'));
 }
});
