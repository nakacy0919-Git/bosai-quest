import test from 'node:test';
import assert from 'node:assert/strict';
import {qrMatrix,qrSvg} from '../public/qr.js';
import {publicAppURL,publicInviteURL} from '../public/transport.js';
const base='https://nakacy0919-git.github.io/bosai-quest/';
const worker='https://bosai-quest.nakacymade.workers.dev';
test('home and room QR links are clean, preserve the Pages path, and omit unrelated data',()=>{
 const input=base+'?v=old&room=ABCDEFGH&token=private&server=https://example.com#old';
 assert.equal(publicAppURL(input),base);
 const url=new URL(publicInviteURL(input,'ABCD2345',worker,6,5));
 assert.equal(url.pathname,'/bosai-quest/');assert.equal(url.hash,'');
 assert.deepEqual([...url.searchParams.keys()],['room','size','teams','server']);
 assert.equal(url.searchParams.get('server'),worker);
 assert.equal(url.searchParams.get('size'),'6');
 assert.equal(url.searchParams.get('teams'),'5');
 assert.equal(url.searchParams.get('room'),'ABCD2345');
 assert.equal(publicInviteURL(worker+'/?old=1','ABCD2345',worker,6,5),worker+'/?room=ABCD2345&size=6&teams=5');
});
test('QR encoder supports full URLs, multiple RS blocks, quiet zone and length boundary',()=>{
 for(const [text,side] of [['AB23CD',21],[base,29],[worker+'/?room=ABCDEFGH&size=6&teams=5',37],[publicInviteURL(base,'ABCDEFGH',worker,6,5),41],['x'.repeat(250),57]]){
  const m=qrMatrix(text);assert.equal(m.length,side);assert(m.every(r=>r.length===side));
  const svg=qrSvg(text,'参加QR');assert(svg.includes('viewBox="-4 -4 '+(side+8)+' '+(side+8)+'"'));assert(svg.includes('aria-label="参加QR"'));
 }
 assert.throws(()=>qrMatrix('x'.repeat(272)),/too long/);
});
