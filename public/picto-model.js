// Pictograms use the existing compact 0–100 coordinate protocol.
export const MAX_STROKES=25, MAX_POINTS=180;
export const copyStrokes=s=>s.map(line=>line.map(p=>[...p]));
export function packStrokes(strokes){
 const lines=strokes.filter(s=>s.length).slice(0,MAX_STROKES).map(s=>s.length===1?[s[0],s[0]]:s);
 const total=lines.reduce((n,s)=>n+s.length,0);
 if(total<=MAX_POINTS)return copyStrokes(lines);
 const budget=MAX_POINTS-lines.length*2, extra=total-lines.length*2;
 let left=budget;
 return lines.map((s,i)=>{const n=2+Math.min(left,Math.floor((s.length-2)*budget/extra));left-=n-2;return Array.from({length:n},(_,j)=>[...s[Math.round(j*(s.length-1)/(n-1))]])});
}
function distanceToSegment(p,a,b){const x=b[0]-a[0],y=b[1]-a[1],t=x*x+y*y?Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y))):0;return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y)}
export function eraseAt(strokes,p,r=5){return strokes.filter(s=>!s.some((q,i)=>distanceToSegment(p,q,s[Math.max(0,i-1)])<=r))}

// Tagged receipt for a physical picture, transported in the existing stroke envelope.
// A normal pen tap is encoded as two identical points, never three at both corners.
// This is a readiness receipt, not a digital image. No upload or Worker migration.
export function paperReceipt(){return [[[0,0],[0,0],[0,0]],[[100,100],[100,100],[100,100]]]}
export function isPaperReceipt(strokes){return JSON.stringify(strokes)===JSON.stringify(paperReceipt())}
