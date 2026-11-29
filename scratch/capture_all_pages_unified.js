const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

async function getWs() {
  for (let i = 0; i < 30; i++) {
    try {
      const d = await new Promise((res, rej) => http.get('http://127.0.0.1:9222/json/version', r => {
        let b = ''; r.on('data', c => b += c); r.on('end', () => res(JSON.parse(b)));
      }).on('error', rej));
      if (d.webSocketDebuggerUrl) return d.webSocketDebuggerUrl;
    } catch(e) {}
    await new Promise(r => setTimeout(r, 200));
  }
}

async function run() {
  const c = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--window-size=1440,900'
  ]);
  const wsUrl = await getWs();
  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.onopen = r);

  function send(m, p = {}, sid) {
    return new Promise((res, rej) => {
      const id = Math.floor(Math.random() * 1000000);
      const h = e => {
        const msg = JSON.parse(e.data);
        if (msg.id === id) {
          ws.removeEventListener('message', h);
          msg.error ? rej(msg.error) : res(msg.result);
        }
      };
      ws.addEventListener('message', h);
      const pl = { id, method: m, params: p };
      if (sid) pl.sessionId = sid;
      ws.send(JSON.stringify(pl));
    });
  }

  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Page.enable', {}, sessionId);

  // 1. Capture Contact Page (Hero & Channels)
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/contact' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  const scContactHero = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/contact_hero_unified.png', Buffer.from(scContactHero.data, 'base64'));
  console.log('Saved scratch/contact_hero_unified.png');

  // Scroll to Form on Contact Page
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('#query-form') || document.querySelector('.rid-contact-content-grid');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 800));
  const scContactForm = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/contact_form_unified.png', Buffer.from(scContactForm.data, 'base64'));
  console.log('Saved scratch/contact_form_unified.png');

  // 2. Capture About Page (Hero)
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/about' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  const scAbout = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/about_hero_unified.png', Buffer.from(scAbout.data, 'base64'));
  console.log('Saved scratch/about_hero_unified.png');

  // 3. Capture Home Page (Hero & Query)
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  const scHomeHero = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/home_hero_unified.png', Buffer.from(scHomeHero.data, 'base64'));
  console.log('Saved scratch/home_hero_unified.png');

  ws.close();
  c.kill();
}

run().catch(console.error);
