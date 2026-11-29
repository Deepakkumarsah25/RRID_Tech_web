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
  const c = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', ['--headless=new', '--remote-debugging-port=9222', '--disable-gpu', '--window-size=1440,1080']);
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

  // 1. Homepage Query Section
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/#contact_us' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  
  const clipHome = await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('.rid-query-section') || document.querySelector('#contact_us');
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: 0, y: Math.max(0, r.top + window.scrollY), width: 1440, height: Math.min(r.height + 40, 1600), scale: 1 };
    })()`,
    returnByValue: true
  }, sessionId);

  if (clipHome.result.value) {
    const sc = await send('Page.captureScreenshot', { clip: clipHome.result.value }, sessionId);
    fs.writeFileSync('scratch/home_query_current.png', Buffer.from(sc.data, 'base64'));
    console.log('Saved scratch/home_query_current.png');
  }

  // 2. About Page Top & Team
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/about' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));

  const scAbout = await send('Page.captureScreenshot', { fullPage: false }, sessionId);
  fs.writeFileSync('scratch/about_top_current.png', Buffer.from(scAbout.data, 'base64'));
  console.log('Saved scratch/about_top_current.png');

  ws.close();
  c.kill();
}

run().catch(console.error);
