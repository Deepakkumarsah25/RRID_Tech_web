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
  throw new Error('Could not connect to Chrome debugging port 9222');
}

async function run() {
  const chromeProc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--window-size=1440,900'
  ]);

  try {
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
    await send('DOM.enable', {}, sessionId);

    console.log('Navigating to http://127.0.0.1:3000/ ...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    }, sessionId);
    await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }, sessionId);

    // Wait 3.5s for page and video to fully settle
    await new Promise(r => setTimeout(r, 3500));

    // Evaluate alignment in browser runtime
    const evalRes = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const title = document.querySelector('.elementor-element-cda2bed h1');
          const sub = document.querySelector('.elementor-element-bd11d13 p');
          const hero = document.querySelector('.elementor-element-b1f2161');
          const oldImg = document.querySelector('.elementor-element-08eead6');

          const tRect = title ? title.getBoundingClientRect() : null;
          const hRect = hero ? hero.getBoundingClientRect() : null;

          return {
            titleLeft: tRect ? tRect.left : null,
            heroLeft: hRect ? hRect.left : null,
            rightIllustrationFound: !!oldImg,
            titleTextAlign: title ? window.getComputedStyle(title).textAlign : null,
            subTextAlign: sub ? window.getComputedStyle(sub).textAlign : null
          };
        })()
      `,
      returnByValue: true
    }, sessionId);

    console.log('DOM Alignment Check:', JSON.stringify(evalRes.result.value, null, 2));

    // 1. Capture Desktop View
    const shotDesktop = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: 1440, height: 720, scale: 1 }
    }, sessionId);
    fs.writeFileSync('scratch/hero_video_left_aligned_desktop.png', Buffer.from(shotDesktop.data, 'base64'));
    console.log('Saved scratch/hero_video_left_aligned_desktop.png');

    // 2. Capture Mobile View
    console.log('Capturing mobile view...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    }, sessionId);
    await new Promise(r => setTimeout(r, 1500));

    const shotMobile = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: 390, height: 720, scale: 2 }
    }, sessionId);
    fs.writeFileSync('scratch/hero_video_left_aligned_mobile.png', Buffer.from(shotMobile.data, 'base64'));
    console.log('Saved scratch/hero_video_left_aligned_mobile.png');

    // Copy to artifact directory
    const artDir = 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a';
    fs.copyFileSync('scratch/hero_video_left_aligned_desktop.png', `${artDir}/hero_video_left_aligned_desktop.png`);
    fs.copyFileSync('scratch/hero_video_left_aligned_mobile.png', `${artDir}/hero_video_left_aligned_mobile.png`);
    console.log('Artifacts copied successfully!');

    ws.close();
  } finally {
    chromeProc.kill();
  }
}

run().catch(err => {
  console.error('Run error:', err);
  process.exit(1);
});
