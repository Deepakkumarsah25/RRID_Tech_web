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
    '--window-size=1440,1100'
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

  // Navigate to Homepage
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }, sessionId);
  await new Promise(r => setTimeout(r, 2500));

  // 1. Scroll to Why Choose Us Section Top & Main Grid
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('#why_choose_us');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 1000));
  const scTop = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/why_choose_main.png', Buffer.from(scTop.data, 'base64'));
  console.log('Saved scratch/why_choose_main.png');

  // 2. Click Tab 2 (Cloud Architecture) to verify interactive tab switching
  await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = document.querySelector('.rid-why-tab-btn[data-tab="architecture"]');
      if (btn) btn.click();
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 600));
  const scTab2 = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/why_choose_tab_architecture.png', Buffer.from(scTab2.data, 'base64'));
  console.log('Saved scratch/why_choose_tab_architecture.png');

  // 3. Scroll to Comparison Matrix & CTA Banner
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('.rid-why-compare-wrapper');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 800));
  const scCompare = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/why_choose_compare.png', Buffer.from(scCompare.data, 'base64'));
  console.log('Saved scratch/why_choose_compare.png');

  // Copy all to Artifacts directory
  fs.copyFileSync('scratch/why_choose_main.png', 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a/why_choose_main.png');
  fs.copyFileSync('scratch/why_choose_tab_architecture.png', 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a/why_choose_tab_architecture.png');
  fs.copyFileSync('scratch/why_choose_compare.png', 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a/why_choose_compare.png');
  console.log('Copied all screenshots to artifacts directory!');

  ws.close();
  c.kill();
}

run().catch(console.error);
