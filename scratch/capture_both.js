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

  // 1. Capture Contact Section on Homepage
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('#contact_us') || document.querySelector('.rid-query-section');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 1000));

  const scHome = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/home_contact_view.png', Buffer.from(scHome.data, 'base64'));
  console.log('Saved scratch/home_contact_view.png');

  // 2. Capture About Page Top
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/about' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  const scAbout1 = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/about_top_view.png', Buffer.from(scAbout1.data, 'base64'));
  console.log('Saved scratch/about_top_view.png');

  // 3. Scroll to Team section on About Page
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('.rid-about-team-sec');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 1000));
  const scAboutTeam = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/about_team_view.png', Buffer.from(scAboutTeam.data, 'base64'));
  console.log('Saved scratch/about_team_view.png');

  ws.close();
  c.kill();
}

run().catch(console.error);
