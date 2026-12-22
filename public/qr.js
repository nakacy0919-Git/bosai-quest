// QR Model 2, byte mode, error correction L, mask 0. Self-contained and offline.
// Data block sizes and alignment centers for selected ISO QR versions.
const versions=[
 {v:1,blocks:[19],ecc:7,align:[]},
 {v:3,blocks:[55],ecc:15,align:[6,22]},
 {v:5,blocks:[108],ecc:26,align:[6,30]},
 {v:6,blocks:[68,68],ecc:18,align:[6,34]},
 {v:10,blocks:[68,68,69,69],ecc:18,align:[6,28,50]}
];
const mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;a<<=1;if(a&256)a^=285;b>>=1}return r};
function parity(data,count){
 let gen=[1],root=1;for(let i=0;i<count;i++){const next=Array(gen.length+1).fill(0);for(let j=0;j<gen.length;j++){next[j]^=gen[j];next[j+1]^=mul(gen[j],root)}gen=next;root=mul(root,2)}
 const rem=[...data,...Array(count).fill(0)];for(let i=0;i<data.length;i++){const f=rem[i];for(let j=0;j<gen.length;j++)rem[i+j]^=mul(gen[j],f)}return rem.slice(data.length);
}
export function qrMatrix(text){
 const bytes=new TextEncoder().encode(text);
 const spec=versions.find(x=>4+(x.v<10?8:16)+bytes.length*8<=8*x.blocks.reduce((a,b)=>a+b,0));
 if(!spec)throw Error('QR code too long');
 const {v,blocks,ecc,align}=spec,capacity=blocks.reduce((a,b)=>a+b,0)*8;
 const bits=[],add=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push(x>>i&1)};
 add(4,4);add(bytes.length,v<10?8:16);for(const x of bytes)add(x,8);add(0,Math.min(4,capacity-bits.length));while(bits.length%8)bits.push(0);
 const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b,0));for(let k=0;data.length<capacity/8;k++)data.push(k%2?17:236);
 let offset=0;const groups=blocks.map(len=>{const d=data.slice(offset,offset+=len);return {d,e:parity(d,ecc)}});
 const codewords=[];for(let i=0;i<Math.max(...blocks);i++)for(const g of groups)if(i<g.d.length)codewords.push(g.d[i]);for(let i=0;i<ecc;i++)for(const g of groups)codewords.push(g.e[i]);
 const stream=codewords.flatMap(x=>Array.from({length:8},(_,i)=>x>>(7-i)&1));
 const n=v*4+17,m=Array.from({length:n},()=>Array(n).fill(false)),locked=Array.from({length:n},()=>Array(n).fill(false));
 const set=(x,y,b)=>{if(x>=0&&x<n&&y>=0&&y<n){m[y][x]=!!b;locked[y][x]=true}};
 for(const [cx,cy] of [[3,3],[n-4,3],[3,n-4]])for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=Math.max(Math.abs(x),Math.abs(y));set(cx+x,cy+y,d!==2&&d!==4)}
 // Only three corner alignment locations overlap finders. Other alignment patterns
 // override timing modules; this is important for v7+.
 for(const cy of align)for(const cx of align){if((cx===6&&cy===6)||(cx===6&&cy===n-7)||(cx===n-7&&cy===6))continue;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const d=Math.max(Math.abs(x),Math.abs(y));set(cx+x,cy+y,d!==1)}}
 for(let i=8;i<n-8;i++){if(!locked[6][i])set(i,6,i%2===0);if(!locked[i][6])set(6,i,i%2===0)}
 const format=0x77c4,b=i=>(format>>i)&1;
 for(let i=0;i<6;i++)set(8,i,b(i));set(8,7,b(6));set(8,8,b(7));set(7,8,b(8));for(let i=9;i<15;i++)set(14-i,8,b(i));
 for(let i=0;i<8;i++)set(n-1-i,8,b(i));for(let i=8;i<15;i++)set(8,n-15+i,b(i));set(8,n-8,true);
 if(v>=7){let rem=v;for(let i=0;i<12;i++)rem=(rem<<1)^((rem>>11)*0x1f25);const version=(v<<12)|rem;for(let i=0;i<18;i++){const a=n-11+i%3,c=Math.floor(i/3),bit=(version>>i)&1;set(a,c,bit);set(c,a,bit)}}
 let index=0,up=true;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let row=0;row<n;row++){const y=up?n-1-row:row;for(let j=0;j<2;j++){const x=right-j;if(!locked[y][x])m[y][x]=!!((stream[index++]||0)^((x+y)%2===0?1:0))}}up=!up}
 return m;
}
export function qrSvg(text,label='接続コードQR'){const m=qrMatrix(text),size=m.length+8;const alt=String(label).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));return '<svg role="img" aria-label="'+alt+'" class="qr" viewBox="-4 -4 '+size+' '+size+'" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect x="-4" y="-4" width="'+size+'" height="'+size+'" fill="white"/><path d="'+m.map((r,y)=>r.map((v,x)=>v?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('')+'" fill="black"/></svg>'}
