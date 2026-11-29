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

  // Navigate to About Page
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/about' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));

  // Scroll directly to the Team Section
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('#our_team') || document.querySelector('.rid-ab-team-section');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  }, sessionId);
  await new Promise(r => setTimeout(r, 1000));

  const scTeam = await send('Page.captureScreenshot', {}, sessionId);
  fs.writeFileSync('scratch/team_section_updated.png', Buffer.from(scTeam.data, 'base64'));
  console.log('Saved scratch/team_section_updated.png');

  // Copy to Artifacts directory
  fs.copyFileSync('scratch/team_section_updated.png', 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a/team_section_updated.png');
  console.log('Copied to artifacts: team_section_updated.png');

  ws.close();
  c.kill();
}

run().catch(console.error);
