import test from 'node:test';import assert from 'node:assert/strict';
import {normalizeOrigin,roomSocket,inviteURL} from '../public/transport.js';
const pages=new URL('https://nakacy0919-git.github.io/bosai-quest/');
test('Pages never attempts a same-origin websocket before configuration',()=>{assert.equal(normalizeOrigin('',pages),'');assert.throws(()=>roomSocket('','ABCD23',pages),/未設定/)});
test('Pages connects to separate HTTPS Worker and keeps project path in invitation',()=>{const o='https://bosai-quest.example.workers.dev';assert.equal(roomSocket(o,'ABCD23',pages),'wss://bosai-quest.example.workers.dev/api/room/ABCD23');const invite=new URL(inviteURL(pages.href,'ABCD23',o,6,5));assert.equal(invite.pathname,'/bosai-quest/');assert.equal(invite.searchParams.get('server'),o);assert.equal(invite.searchParams.get('size'),'6')});
test('reject credentials, paths and insecure external servers',()=>{for(const x of ['https://user:pass@a.example','https://a.example/path','http://a.example','https://a.example/?token=x'])assert.throws(()=>normalizeOrigin(x,pages));assert.equal(roomSocket('', 'ABCD23',new URL('http://localhost:8787/')),'ws://localhost:8787/api/room/ABCD23')});
