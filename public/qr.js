// QR version 1-L, byte mode, mask 0. Only short ASCII connection codes.
export function qrMatrix(text){
 const bytes=new TextEncoder().encode(text);if(bytes.length>17)throw Error('QR code too long');
 const bits=[];const add=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push(v>>i&1)};
 add(4,4);add(bytes.length,8);for(const x of bytes)add(x,8);add(0,Math.min(4,152-bits.length));while(bits.length%8)bits.push(0);
 const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b,0));for(let k=0;data.length<19;k++)data.push(k%2?17:236);
 const mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;a<<=1;if(a&256)a^=285;b>>=1}return r};
 let gen=[1],root=1;for(let i=0;i<7;i++){let next=Array(gen.length+1).fill(0);for(let j=0;j<gen.length;j++){next[j]^=gen[j];next[j+1]^=mul(gen[j],root)}gen=next;root=mul(root,2)}
 const rem=[...data,...Array(7).fill(0)];for(let i=0;i<19;i++){const f=rem[i];for(let j=0;j<gen.length;j++)rem[i+j]^=mul(gen[j],f)}
 const stream=[...data,...rem.slice(19)].flatMap(x=>Array.from({length:8},(_,i)=>x>>(7-i)&1));
 const n=21,m=Array.from({length:n},()=>Array(n).fill(false)),locked=Array.from({length:n},()=>Array(n).fill(false));
 const set=(x,y,v)=>{if(x>=0&&x<n&&y>=0&&y<n){m[y][x]=!!v;locked[y][x]=true}};
 for(const [cx,cy] of [[3,3],[17,3],[3,17]])for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=Math.max(Math.abs(x),Math.abs(y));set(cx+x,cy+y,d!==2&&d!==4)}
 for(let i=8;i<13;i++){set(i,6,i%2===0);set(6,i,i%2===0)}
 const format=0x77c4,b=i=>(format>>i)&1;
 for(let i=0;i<6;i++)set(8,i,b(i));set(8,7,b(6));set(8,8,b(7));set(7,8,b(8));for(let i=9;i<15;i++)set(14-i,8,b(i));
 for(let i=0;i<8;i++)set(n-1-i,8,b(i));for(let i=8;i<15;i++)set(8,n-15+i,b(i));set(8,n-8,true);
 let index=0,up=true;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<n;v++){const y=up?n-1-v:v;for(let j=0;j<2;j++){const x=right-j;if(!locked[y][x]){m[y][x]=!!((stream[index++]||0)^((x+y)%2===0?1:0))}}}up=!up}
 return m;
}
export function qrSvg(text){const m=qrMatrix(text);return '<svg role="img" aria-label="接続コードQR" class="qr" viewBox="-4 -4 29 29" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect x="-4" y="-4" width="29" height="29" fill="white"/>'+m.map((r,y)=>r.map((v,x)=>v?'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="black"/>':'').join('')).join('')+'</svg>'}
