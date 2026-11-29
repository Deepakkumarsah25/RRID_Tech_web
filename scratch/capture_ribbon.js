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
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }, sessionId);
  await new Promise(r => setTimeout(r, 3500));

  // Find clip coordinates of .rid-wcl-trust-ribbon
  const res = await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('.rid-wcl-trust-ribbon');
      if (!el) return null;
      el.scrollIntoView();
      const rect = el.getBoundingClientRect();
      return {
        x: 0,
        y: Math.max(0, window.scrollY + rect.top - 20),
        width: 1440,
        height: Math.round(rect.height + 40),
        scale: 1
      };
    })()`,
    returnByValue: true
  }, sessionId);

  console.log('Ribbon Clip:', res.result?.value);
  await new Promise(r => setTimeout(r, 1000));

  if (res.result?.value) {
    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      clip: res.result.value
    }, sessionId);
    fs.writeFileSync('scratch/why_choose_ribbon.png', Buffer.from(shot.data, 'base64'));
    console.log('Saved scratch/why_choose_ribbon.png');
    
    const artifactPath = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\40aac945-9c50-401e-90b1-9e5a94c26f5a\\why_choose_ribbon.png';
    fs.copyFileSync('scratch/why_choose_ribbon.png', artifactPath);
    console.log('Copied to artifact:', artifactPath);
  }

  c.kill();
  process.exit(0);
}

run();
