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

  // Scroll to section so everything renders
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('why_choose_us');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`,
    returnByValue: true
  }, sessionId);

  await new Promise(r => setTimeout(r, 1500));

  const dim = await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('why_choose_us');
      const rect = el.getBoundingClientRect();
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      return {
        top: Math.round(rect.top + scrollY),
        height: Math.round(rect.height)
      };
    })()`,
    returnByValue: true
  }, sessionId);

  console.log('Dim with scrollY:', dim.result?.value);

  if (dim.result?.value) {
    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      clip: {
        x: 0,
        y: dim.result.value.top,
        width: 1440,
        height: dim.result.value.height,
        scale: 1
      },
      captureBeyondViewport: true
    }, sessionId);
    fs.writeFileSync('scratch/why_choose_light_clean.png', Buffer.from(shot.data, 'base64'));
    console.log('Saved scratch/why_choose_light_clean.png');
    
    const artifactPath = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\40aac945-9c50-401e-90b1-9e5a94c26f5a\\why_choose_light_clean.png';
    fs.copyFileSync('scratch/why_choose_light_clean.png', artifactPath);
    console.log('Copied to artifact:', artifactPath);
  }

  c.kill();
  process.exit(0);
}

run();
