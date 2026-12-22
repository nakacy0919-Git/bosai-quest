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

test('bundled offline QR decoder reads resident card codes',async()=>{
 const {readFileSync}=await import('node:fs');const {runInNewContext}=await import('node:vm');
 const scope={self:{}};runInNewContext(readFileSync(new URL('../public/vendor/jsqr.min.js',import.meta.url),'utf8'),scope);
 const {qrMatrix}=await import('../public/qr.js');const code='BQABCDEFGH',m=qrMatrix(code),scale=8,n=(m.length+8)*scale,pixels=new Uint8ClampedArray(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=Math.floor(y/scale)-4,c=Math.floor(x/scale)-4,v=m[r]?.[c]?0:255,k=(y*n+x)*4;pixels[k]=pixels[k+1]=pixels[k+2]=v;pixels[k+3]=255}
 assert.equal(scope.self.jsQR(pixels,n,n,{inversionAttempts:'dontInvert'}).data,code);
});
