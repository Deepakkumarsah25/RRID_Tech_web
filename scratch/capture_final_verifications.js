const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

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

  // 1. Home Page: Query Section
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/#contact_us' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('#contact_us');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 1000));
  const scQuery = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/home_query_perfect.png', Buffer.from(scQuery.data, 'base64'));
  console.log('Saved scratch/home_query_perfect.png');

  // 2. About Page: Hero & Terminal
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/about' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  const scAbHero = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/about_hero_terminal.png', Buffer.from(scAbHero.data, 'base64'));
  console.log('Saved scratch/about_hero_terminal.png');

  // 3. About Page: Studio & Video
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('.rid-ab-studio-section');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 800));
  const scAbStudio = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/about_video_studio.png', Buffer.from(scAbStudio.data, 'base64'));
  console.log('Saved scratch/about_video_studio.png');

  // 4. About Page: Capabilities & Mockups
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('.rid-ab-caps-showcase');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 800));
  const scAbCaps = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/about_capabilities_mockups.png', Buffer.from(scAbCaps.data, 'base64'));
  console.log('Saved scratch/about_capabilities_mockups.png');

  // 5. About Page: Team Members Section (Clean: Image + Name + Role only)
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('#our_team') || document.querySelector('.rid-ab-team-section');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 800));
  const scAbTeam = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/about_team_clean.png', Buffer.from(scAbTeam.data, 'base64'));
  console.log('Saved scratch/about_team_clean.png');

  ws.close();
  c.kill();
}

run().catch(console.error);
