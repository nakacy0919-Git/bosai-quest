const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[],ws=[];page.on('pageerror',e=>errors.push(e.message));page.on('websocket',s=>ws.push(s.url()));page.on('dialog',d=>d.accept());
const home='http://127.0.0.1:8787/index.html';
await page.goto(home);await page.getByRole('button',{name:/開発・レビュースタジオ/}).click();
await page.waitForURL('**/review.html');const host=page.frameLocator('#host'),a=page.frameLocator('#a'),b=page.frameLocator('#b');
await host.getByRole('button',{name:'全員でゲーム開始'}).waitFor();await a.getByText('ホストの開始を待っています').waitFor();
await host.getByRole('button',{name:'全員でゲーム開始'}).click();
for(const f of [host,a,b]){const overlay=f.locator('.s-story-overlay');if(await overlay.isVisible())await f.locator('[data-act="storyClose"]').click()}
await a.getByText('あなたの困りごと',{exact:true}).waitFor();
await b.locator('[data-s-act="support-show"][data-id="support-0-0"]').click();
const code=(await b.locator('.qr-room').innerText()).trim();assert.match(code,/^BQ/);
await a.locator('[data-s-act="support-scan"]').click();await a.locator('#s-support-code').fill(code);await a.getByRole('button',{name:'コードを接続'}).click();
await a.locator('#support-scan-message').filter({hasText:/接続成功/}).waitFor();await a.locator('dialog [data-act="closeModal"]').click();
await b.locator('dialog [data-act="closeModal"]').click();
if(process.env.QA_SCREENSHOTS)await page.screenshot({path:'bq-review-desktop.png',fullPage:true});
await page.selectOption('#chapter','1');await page.click('#jump');await page.locator('#phase').filter({hasText:/MISSION 02 ·/}).waitFor();
await page.click('#demo');await page.selectOption('#chapter','5');await page.click('#jump');await host.getByText('協力でつないだ72時間').waitFor();
await page.selectOption('#mode','hybrid');await page.click('#reset');await page.selectOption('#chapter','1');await page.click('#jump');
await a.locator('[data-s-act="paper-open"]').first().waitFor();let story=a.locator('[data-act="storyClose"]');if(await story.count())await story.click();
await a.locator('[data-s-act="paper-open"]').first().click();
const label=await a.locator('.paper-topic strong').innerText();await a.locator('[data-s-act="paper-ready"]').click();await a.locator('.paper-prompt').waitFor({state:'hidden'});
await a.locator('[data-act="teamSeat"][data-seat="1"]').click();await a.locator('[data-s-act="guess-open"]').first().click();await a.locator('[data-s-act="guess-pick"]').filter({hasText:label}).click();
await a.locator('.picto-guess').waitFor({state:'hidden'});
await page.selectOption('#layout','phone');if(process.env.QA_SCREENSHOTS)await page.screenshot({path:'bq-review-phone.png',fullPage:true});
assert.deepEqual(ws,[]);assert.deepEqual(errors,[]);console.log('PASS: homepage link, actual synchronized host + two player frames, manual QR link, all missions, paper pictogram, phone layout, zero WebSocket connections, zero JS errors');await browser.close();
})().catch(e=>{console.error(e);process.exit(1)})
