// GitHub Pages is static. Point this at the deployed Cloudflare Worker origin
// (no path, token, or query). The same-origin Worker/local dev needs no override.
export const DEFAULT_ROOM_ORIGIN = 'https://bosai-quest.nakacymade.workers.dev';
export function isPages(location){return /\.github\.io$/i.test(location.hostname)}
export function defaultRoomOrigin(location){return isPages(location)?DEFAULT_ROOM_ORIGIN:location.origin}
export function normalizeOrigin(value, location){
 if(!value)return isPages(location)?'':location.origin;
 const u=new URL(value);
 const local=['localhost','127.0.0.1','[::1]'].includes(u.hostname);
 if((u.protocol!=='https:'&&!(local&&u.protocol==='http:'&&location.protocol==='http:'))||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('通信サーバーは HTTPS のオリジン（パスなし）で指定してください。');
 return u.origin;
}
export function roomSocket(origin,room,location){
 const base=normalizeOrigin(origin,location);
 if(!base)throw Error('オンライン通信サーバーが未設定です。1台リハーサルはすぐに使えます。');
 if(!/^(?:[0-9]{8}|[A-Z2-9]{6,12})$/.test(room))throw Error('ルームコードを確認してください。');
 const u=new URL('/api/room/'+room,base);u.protocol=u.protocol==='https:'?'wss:':'ws:';return u.href;
}
export function inviteURL(href,room,origin,size,teams){
 const u=new URL(href);u.searchParams.set('room',room);u.searchParams.set('size',String(size));u.searchParams.set('teams',String(teams));
 if(origin&&origin!==u.origin)u.searchParams.set('server',origin);else u.searchParams.delete('server');return u.href;
}


// Strip unrelated query parameters and fragments. The home QR never includes a room
// or credential; the invitation QR contains only the public room settings.
export function publicAppURL(href){
 const u=new URL(href);u.search='';u.hash='';return u.href;
}
export function publicInviteURL(href,room,origin,size,teams){
 return inviteURL(publicAppURL(href),room,origin,size,teams);
}
