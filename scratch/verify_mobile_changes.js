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
    '--window-size=390,844'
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
  
  // Set mobile device emulation (390 x 844 iPhone style)
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  }, sessionId);

  await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }, sessionId);
  await new Promise(r => setTimeout(r, 3500));

  // 1. Capture Why Choose Us on Mobile
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('.elementor-element-a83837e');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`,
    returnByValue: true
  }, sessionId);
  await new Promise(r => setTimeout(r, 1200));

  const dimWhy = await send('Runtime.evaluate', {
    expression: `(() => {
      const header = document.querySelector('.elementor-element-a83837e');
      const marquee = document.querySelector('.why-choose-mobile-marquee');
      const hRect = header.getBoundingClientRect();
      const mRect = marquee ? marquee.getBoundingClientRect() : { height: 350 };
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      return {
        top: Math.round(hRect.top + scrollY),
        height: Math.round(hRect.height + mRect.height + 40)
      };
    })()`,
    returnByValue: true
  }, sessionId);
  console.log('Mobile Why Choose Dim:', dimWhy.result?.value);

  if (dimWhy.result?.value) {
    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      clip: {
        x: 0,
        y: dimWhy.result.value.top,
        width: 390,
        height: dimWhy.result.value.height,
        scale: 1
      },
      captureBeyondViewport: true
    }, sessionId);
    fs.writeFileSync('scratch/mobile_why_choose_marquee.png', Buffer.from(shot.data, 'base64'));
    console.log('Saved scratch/mobile_why_choose_marquee.png');

    const artifactPath = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\40aac945-9c50-401e-90b1-9e5a94c26f5a\\mobile_why_choose_marquee.png';
    fs.copyFileSync('scratch/mobile_why_choose_marquee.png', artifactPath);
  }

  // 2. Capture Query Section on Mobile (Verify illustration is hidden)
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('query_section') || document.querySelector('.rid-query-section');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`,
    returnByValue: true
  }, sessionId);
  await new Promise(r => setTimeout(r, 1200));

  const dimQuery = await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('query_section') || document.querySelector('.rid-query-section');
      const ill = document.querySelector('.rid-q-illustration-col');
      const rect = el.getBoundingClientRect();
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      return {
        top: Math.round(rect.top + scrollY),
        height: Math.min(Math.round(rect.height), 1200),
        illDisplay: ill ? window.getComputedStyle(ill).display : 'not-found'
      };
    })()`,
    returnByValue: true
  }, sessionId);
  console.log('Mobile Query Dim & Ill Display:', dimQuery.result?.value);

  if (dimQuery.result?.value) {
    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      clip: {
        x: 0,
        y: dimQuery.result.value.top,
        width: 390,
        height: dimQuery.result.value.height,
        scale: 1
      },
      captureBeyondViewport: true
    }, sessionId);
    fs.writeFileSync('scratch/mobile_query_no_illustration.png', Buffer.from(shot.data, 'base64'));
    console.log('Saved scratch/mobile_query_no_illustration.png');

    const artifactPath = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\40aac945-9c50-401e-90b1-9e5a94c26f5a\\mobile_query_no_illustration.png';
    fs.copyFileSync('scratch/mobile_query_no_illustration.png', artifactPath);
  }

  c.kill();
  process.exit(0);
}

run();
