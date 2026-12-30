// Adaptive, non-scrolling exhibit reader: pages pack actual measured content.
export class AtlasReader{
 constructor(body,lang,onPage){
  this.body=body;this.lang=lang;this.onPage=onPage;this.pages=[];this.index=0;
  this.resize=()=>{clearTimeout(this.resizeTimer);this.resizeTimer=setTimeout(()=>{if(this.body.closest('dialog').open)this.pack(this.index)},120)};
  window.addEventListener('resize',this.resize);
 }
 destroy(){window.removeEventListener('resize',this.resize);clearTimeout(this.resizeTimer)}
 t(ja,en){return this.lang==='ja'?ja:en}
 open(header,html,photoMode=false){
  this.body.innerHTML='<header class="reader-head">'+header+'</header><div class="reader-viewport"><div class="reader-page"></div></div><nav class="reader-nav" aria-label="'+this.t('資料のページ','Exhibit pages')+'"><button data-reader="-1" aria-label="'+this.t('前のページ','Previous page')+'"><i></i><span>'+this.t('前へ','Back')+'</span></button><output aria-live="polite"></output><button data-reader="1" aria-label="'+this.t('次のページ・さらに情報を見る','Next page · more information')+'"><span>'+this.t('さらに見る','More')+'</span><i></i></button></nav>';
  this.viewport=this.body.querySelector('.reader-viewport');this.page=this.body.querySelector('.reader-page');this.nav=this.body.querySelector('.reader-nav');
  this.source=document.createElement('div');this.source.innerHTML=html;this.photoMode=photoMode;
  this.nav.addEventListener('click',e=>{const b=e.target.closest('[data-reader]');if(b)this.move(+b.dataset.reader)});
  this.pack(0);
 }
 move(delta){const next=this.index+delta;if(next>=0&&next<this.pages.length)this.show(next,delta)}
 show(index,direction=0){
  this.index=index;this.page.replaceChildren(...this.pages[index].map(n=>n.cloneNode(true)));
  this.page.classList.toggle('reader-scroll-fallback',!!this.page.querySelector('.reader-fit'));this.page.scrollTop=0;
  this.page.classList.toggle('reader-photo-page',!!this.page.querySelector('.reader-photo-layout'));
  this.page.classList.remove('reader-in-left','reader-in-right');if(direction){void this.page.offsetWidth;this.page.classList.add(direction>0?'reader-in-right':'reader-in-left')}
  const [prev,next]=this.nav.querySelectorAll('button');prev.disabled=index===0;next.disabled=index===this.pages.length-1;next.classList.toggle('more',!next.disabled);
  this.nav.querySelector('output').textContent=(index+1)+' / '+this.pages.length;
  this.onPage?.(this.page);
 }
 pack(index){
  const units=[];
  // Desktop photograph and information share one slide whenever the available height allows it.
  if(this.photoMode&&this.viewport.clientWidth>640){
   const layout=document.createElement('div');layout.className='reader-photo-layout';
   const src=[...this.source.children];const photo=src.shift().cloneNode(true),copy=document.createElement('div');copy.className='reader-photo-copy';copy.append(...src.map(n=>n.cloneNode(true)));layout.append(photo,copy);units.push(layout);
  }else units.push(...[...this.source.children].map(n=>n.cloneNode(true)));
  this.pages=[];this.page.classList.remove('reader-scroll-fallback');this.page.replaceChildren();
  const fits=()=>this.page.scrollHeight<=this.viewport.clientHeight+2;
  let current=[];
  const flush=()=>{if(current.length)this.pages.push(current);current=[];this.page.replaceChildren()};
  const add=el=>{this.page.append(el);current.push(el.cloneNode(true));if(fits())return true;this.page.lastElementChild.remove();current.pop();return false};
  const split=(el)=>{
   const name=el.tagName;
   if(el.classList.contains('reader-photo-layout'))return [el.firstElementChild.cloneNode(true),...[...el.lastElementChild.children].map(n=>n.cloneNode(true))];
   // Tables, source links, nested archive data and chart lists are divided at real row boundaries.
   const table=el.matches('.table-scroll')?el.querySelector('table'):el.querySelector(':scope > .table-scroll table');
   if(table&&table.tBodies[0]?.rows.length>1){
    const rows=[...table.tBodies[0].rows];const chunks=[];const count=Math.min(Math.ceil(rows.length/2),this.viewport.clientHeight<350?3:this.viewport.clientHeight<550?5:8);
    for(let i=0;i<rows.length;i+=count){const c=el.cloneNode(true),tb=c.querySelector('tbody');tb.replaceChildren(...rows.slice(i,i+count).map(r=>r.cloneNode(true)));chunks.push(c)}return chunks;
   }
   if(el.matches('details')){const s=document.createElement('section');s.className='sheet';const h=document.createElement('h3');h.textContent=el.querySelector('summary')?.textContent??'';s.append(h,...[...el.children].filter(n=>n.tagName!=='SUMMARY').map(n=>n.cloneNode(true)));return [s]}
   const children=[...el.children],heading=children.find(n=>n.matches('h3,h4'));
   if(children.length>1&&!el.matches('.field,.big-stat,.data-hero,.photo-frame,.v4-chart,.v4-rank,.number-art,.language-chips,.donut-detail,.mit-detail,.mit-fact,.mit-watch-links')){
    const contents=children.filter(n=>n!==heading);
    if(contents.length>0)return contents.map(n=>{
     if(!heading)return n.cloneNode(true);
     const wrapper=document.createElement('section');wrapper.className=el.classList.contains('sources')?'sources':'sheet reader-split';
     wrapper.append(heading.cloneNode(true),n.cloneNode(true));return wrapper
    });
   }
   // Long single textual fields are divided into readable paragraphs without truncating.
   if(!el.querySelector('svg,canvas,img,table,button,a,.photo')&&el.textContent.length>180){
    const text=el.textContent;const pieces=[];let i=0;const max=Math.max(90,Math.floor(this.viewport.clientWidth/18)*Math.floor(this.viewport.clientHeight/28)*.53);
    while(i<text.length){let end=Math.min(text.length,i+max);if(end<text.length){const cut=Math.max(text.lastIndexOf('。',end),text.lastIndexOf(' ',end));if(cut>i+max*.55)end=cut+1}const p=document.createElement('section');p.className='sheet';p.textContent=text.slice(i,end);pieces.push(p);i=end}
    if(pieces.length>1)return pieces;
   }
   return [];
  };
  const place=(el,depth=0)=>{
   if(el.matches('details'))el.open=true;
   if(add(el))return;
   if(current.length){flush();if(add(el))return}
   const parts=depth<12?split(el):[];
   if(parts.length>0&&!(parts.length===1&&parts[0].outerHTML===el.outerHTML)){for(const part of parts)place(part,depth+1);return}
   // Keep an indivisible unit intact; allow local scrolling only when it cannot fit.
   el.classList.add('reader-fit');this.page.append(el);current.push(el.cloneNode(true));flush();
  };
  for(const el of units)place(el);flush();
  if(!this.pages.length)this.pages=[[]];
  this.show(Math.min(index,this.pages.length-1));
 }
}
