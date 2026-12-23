// Shared pointer/keyboard placement board. All writes use the existing authenticated protocol.
import {ZONES,FACILITIES,STOCK} from './shelter.js?v=20261223m5';
export function boardAction(item,target){
 if(!item||!target)return null;
 if(item.kind==='resident'&&target.kind==='zone'&&Number.isInteger(item.seat)&&Number.isInteger(target.cell)&&ZONES[target.cell]&&!['通路','救護・相談'].includes(ZONES[target.cell]))return {type:'s-place',seat:item.seat,cell:target.cell};
 if(item.kind==='facility'&&target.kind==='zone'&&FACILITIES.includes(item.item)&&Number.isInteger(target.cell)&&ZONES[target.cell]&&ZONES[target.cell]!=='通路')return {type:'s-facility',facility:item.item,cell:target.cell};
 if(item.kind==='supply'&&target.kind==='recipient'&&Object.hasOwn(STOCK,item.item)&&Number.isInteger(target.seat))return {type:'s-allocate',item:item.item,seat:target.seat};
 return null;
}
export function installBoards(root,context){
 let selected=null,drag=null,ghost=null,suppressUntil=0,raf=0;
 const itemOf=e=>({kind:e.dataset.boardItem,item:e.dataset.item,seat:Number(e.dataset.seat)});
 const targetOf=e=>({kind:e.dataset.boardTarget,cell:Number(e.dataset.cell),seat:Number(e.dataset.seat)});
 const allowed=()=>context()?.allowed;
 const scope=()=>context()?.scope;
 const clear=()=>{selected=null;root.querySelectorAll('.board-selected,.board-allowed').forEach(e=>e.classList.remove('board-selected','board-allowed'));const hint=root.querySelector('[data-board-hint]');if(hint)hint.textContent=hint.dataset.boardHint;};
 const paint=()=>{if(!selected)return;root.querySelectorAll('[data-board-item]').forEach(e=>{const i=itemOf(e);e.classList.toggle('board-selected',i.kind===selected.kind&&(i.kind==='resident'?i.seat===selected.seat:i.item===selected.item))});root.querySelectorAll('[data-board-target]').forEach(e=>e.classList.toggle('board-allowed',!e.disabled&&!!boardAction(selected,targetOf(e))));const hint=root.querySelector('[data-board-hint]');if(hint)hint.textContent=selected.label+'：配置先を選択してください。'+(selected.clue?' '+selected.clue:'');};
 const select=e=>{if(!allowed()||e.disabled)return;selected={...itemOf(e),label:e.dataset.label||e.textContent.trim(),clue:e.dataset.clue||'',scope:scope()};paint()};
 const place=e=>{if(!allowed()||!selected||selected.scope!==scope()||e.disabled)return;const action=boardAction(selected,targetOf(e));if(!action){context()?.toast('この場所には配置できません。',true);return}clear();context()?.send(action)};
 const scrollDuringDrag=()=>{if(!drag?.moved)return;const panel=root.querySelector('.player-content.s-scroll,.s-participant.s-scroll');if(panel){const r=panel.getBoundingClientRect();if(drag.clientY<r.top+48)panel.scrollTop-=9;else if(drag.clientY>r.bottom-48)panel.scrollTop+=9}raf=requestAnimationFrame(scrollDuringDrag)};
 const cleanup=()=>{cancelAnimationFrame(raf);ghost?.remove();ghost=null;root.querySelectorAll('.board-hover').forEach(e=>e.classList.remove('board-hover'));drag=null};
 root.addEventListener('click',e=>{if(e.target.closest('[data-layout-palette]')){root.querySelector('.layout-palette')?.scrollIntoView({block:'start',behavior:'smooth'});return}const item=e.target.closest('[data-board-item]'),target=e.target.closest('[data-board-target]');if(!item&&!target)return;if(Date.now()<suppressUntil){e.preventDefault();return}if(item){select(item);if(selected&&item.closest('.layout-palette')&&window.innerWidth<=1130){const floor=root.querySelector('.layout-selection');if(floor&&floor.getBoundingClientRect().top>window.innerHeight*.65)floor.scrollIntoView({block:'start',behavior:'smooth'})}return}if(target){place(target)}});
 root.addEventListener('keydown',e=>{if(e.key==='Escape'){clear();cleanup()}});
 root.addEventListener('pointerdown',e=>{const item=e.target.closest('[data-board-item]');if(!item||item.disabled||!allowed()||e.button!==0||!e.isPrimary)return;drag={item,pointer:e.pointerId,x:e.clientX,y:e.clientY,moved:false};item.setPointerCapture?.(e.pointerId)});
 root.addEventListener('pointermove',e=>{if(!drag||drag.pointer!==e.pointerId)return;drag.clientY=e.clientY;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;if(!drag.moved){drag.moved=true;select(drag.item);ghost=document.createElement('div');ghost.className='board-ghost';ghost.textContent=selected?.label||'';document.body.append(ghost);raf=requestAnimationFrame(scrollDuringDrag)}e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';root.querySelectorAll('.board-hover').forEach(x=>x.classList.remove('board-hover'));const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-board-target]');if(target&&!target.disabled&&boardAction(selected,targetOf(target)))target.classList.add('board-hover')});
 root.addEventListener('pointerup',e=>{if(!drag||drag.pointer!==e.pointerId)return;if(drag.moved){const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-board-target]');suppressUntil=Date.now()+300;cleanup();if(target)place(target);return}cleanup()});
 root.addEventListener('pointercancel',()=>{cleanup();clear()});
 return {afterRender(){if(drag&&!root.contains(drag.item))cleanup();if(selected&&selected.scope===scope()&&allowed())paint();else clear()},clear};
}
