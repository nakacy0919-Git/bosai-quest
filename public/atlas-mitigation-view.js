import {MITIGATION_COUNTS,MITIGATION_TOPICS,topicLabel,mediaUrl,thumbnailUrl,photoUrl} from './atlas-mitigation.js?v=mitigation1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const l=(a,lang)=>a?.[lang==='ja'?0:1]??'';
const t=(lang,ja,en)=>lang==='ja'?ja:en;
const link=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
export function mediaVisual(c,lang,detail=false){
 const photo=c.media.kind==='photo';
 const type=photo?t(lang,'実物写真','Documentary photograph'):t(lang,'公式動画','Official video');
 if(photo)return '<div class="mit-media mit-photo '+(detail?'mit-detail':'')+'"><img src="'+esc(photoUrl(c))+'" alt="'+esc(l(c.title,lang))+'" '+(!detail?'loading="lazy"':'')+'><span class="mit-media-tag">'+type+'</span></div>';
 // A blocked thumbnail does not hide the title or playback action.
 const pic='<img class="mit-thumb" src="'+esc(thumbnailUrl(c))+'" alt="" loading="lazy" referrerpolicy="no-referrer">';
 const cover=c.media.cover?' style="--mit-cover:url(./assets/atlas-mitigation/'+esc(c.media.cover)+')"':'';
 const cls='mit-media mit-video '+(detail?'mit-detail':'');
 const play='<span class="mit-play" aria-hidden="true"><i></i></span>';
 const warning=c.media.warning?'<span class="mit-warning-mark">'+t(lang,'実際の災害映像あり','Real disaster footage')+'</span>':'';
 if(detail)return '<div class="'+cls+'" data-mit-player'+cover+'><button type="button" data-mit-play="'+esc(c.media.video)+'" aria-label="'+esc(l(c.title,lang)+' '+t(lang,'動画を再生（YouTube）','Play video (YouTube)'))+'">'+pic+play+'<span class="mit-play-copy">'+t(lang,'動画を再生','Play video')+'</span></button><span class="mit-media-tag">YouTube</span>'+warning+'</div>';
 return '<div class="'+cls+'"'+cover+'>'+pic+play+'<span class="mit-media-tag">YouTube</span>'+warning+'</div>';
}
export function mitigationCard(c,lang){
 return '<button class="tile mit-tile" type="button" data-card="'+esc(c.id)+'">'+mediaVisual(c,lang)+'<div class="tile-copy"><span class="category">'+esc(topicLabel(c.topic,lang))+' · '+esc(l(c.publisher,lang))+'</span><h3>'+esc(l(c.title,lang))+'</h3><p>'+esc(l(c.question,lang))+'</p><span class="tile-more">'+(c.media.kind==='photo'?t(lang,'写真を見る','View photo'):t(lang,'映像を見る','Watch video'))+'</span></div></button>';
}
export function mitigationDetail(c,lang){
 const m=c.media,photo=m.kind==='photo';
 const warning=m.warning?'<div class="mit-warning" role="note">'+esc(l(m.warning,lang))+'</div>':'';
 const metric=c.metric?'<div class="mit-fact"><strong>'+esc(l(c.metric[0],lang))+'</strong><span>'+esc(l(c.metric[1],lang))+'</span>'+link(c.metric[2],t(lang,'数値の出典','Figure source'))+'</div>':'';
 const credit=photo?'<div class="sources mit-credit"><h3>'+t(lang,'写真の出典・利用条件','Photograph credit & license')+'</h3><p>'+esc(m.author)+' · '+esc(m.date)+' · '+link(m.license,m.rights)+'<br>'+t(lang,'Wikimedia Commons・縮小画像をWebPに変換（内容変更なし）','Wikimedia Commons · resized copy converted to WebP (content unchanged)')+'</p>'+link(m.original,t(lang,'原画像・ライセンス情報','Original photo & license'))+'</div>':'';
 const actions=photo?'':'<div class="mit-watch-links">'+link(mediaUrl(c),t(lang,'YouTubeで視聴する','Open on YouTube'))+'<small>'+esc(l(m.language,lang))+' · '+t(lang,'再生時にYouTubeへ接続します。学校の制限で再生できないことがあります。','Playback connects to YouTube. School network restrictions may prevent playback.')+'</small></div>';
 return mediaVisual(c,lang,true)+warning+actions+'<section class="sheet mit-summary"><h3>'+t(lang,'取り組みの仕組み','How it works')+'</h3><p>'+esc(l(c.summary,lang))+'</p></section>'+metric+'<section class="action-note"><h3>'+t(lang,'私たちにできること','What we can do')+'</h3><p>'+esc(l(c.action,lang))+'</p></section><section class="sources"><h3>'+t(lang,'公的機関・公開元の資料','Publisher & reference')+'</h3>'+link(c.source,l(c.publisher,lang))+'</section>'+credit;
}
export function playMitigationVideo(button,c,lang){
 if(c?.media.kind!=='video'||button.dataset.mitPlay!==c.media.video||!mediaUrl(c))return false;
 const container=button.closest('[data-mit-player]');if(!container)return false;
 const iframe=document.createElement('iframe');
 iframe.src='https://www.youtube-nocookie.com/embed/'+c.media.video+'?autoplay=1&rel=0';
 iframe.title=l(c.title,lang);iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;
 iframe.referrerPolicy='strict-origin-when-cross-origin';
 container.replaceChildren(iframe);container.classList.add('mit-playing');iframe.focus();return true;
}
export function mitigationRoom(exhibits,lang){
 const featured=['mit-shaft-photo','mit-watarase','mit-tower','mit-maeslant','mit-edefense','mit-easy-rain'].map(id=>exhibits.find(c=>c.id===id)).filter(Boolean);
 return '<div class="mit-room"><div class="mit-room-heading"><div><h1>'+t(lang,'減災の取り組み','Disaster risk reduction')+'</h1><p>'+t(lang,'施設・技術・人の行動を、実物と映像で学ぶ。','Explore infrastructure, technology and community action through real images and videos.')+'</p></div><div class="mit-room-count"><strong>'+MITIGATION_COUNTS.videos+'</strong>'+t(lang,' 動画',' videos')+'　<strong>'+MITIGATION_COUNTS.photos+'</strong>'+t(lang,' 写真',' photos')+'</div></div><div class="mit-wall-grid">'+featured.map(c=>'<button class="mit-wall-card" data-card="'+esc(c.id)+'">'+mediaVisual(c,lang)+'<span>'+esc(l(c.title,lang))+'</span></button>').join('')+'</div><div class="mit-topic-grid">'+MITIGATION_TOPICS.map(([id,ja,en])=>'<button data-mit-topic="'+id+'">'+esc(t(lang,ja,en))+'</button>').join('')+'</div><button class="mit-all" data-sector-list="mitigation">'+t(lang,'減災の全展示を見る','Explore all mitigation exhibits')+'</button></div>';
}
