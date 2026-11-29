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

    // --- 1. Desktop View of /projects ---
    console.log('Navigating to http://127.0.0.1:3000/projects (Desktop)...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    }, sessionId);
    await send('Page.navigate', { url: 'http://127.0.0.1:3000/projects' }, sessionId);
    await new Promise(r => setTimeout(r, 2500));

    const shotDesktop = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
    fs.writeFileSync('scratch/projects_hero_desktop.png', Buffer.from(shotDesktop.data, 'base64'));
    console.log('Saved scratch/projects_hero_desktop.png');

    // --- 2. Mobile View of /projects ---
    console.log('Navigating to http://127.0.0.1:3000/projects (Mobile)...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    }, sessionId);
    await new Promise(r => setTimeout(r, 1500));

    const shotMobile = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
    fs.writeFileSync('scratch/projects_hero_mobile.png', Buffer.from(shotMobile.data, 'base64'));
    console.log('Saved scratch/projects_hero_mobile.png');

    // --- 3. Home Page Header with Projects link ---
    console.log('Navigating to http://127.0.0.1:3000/ (Desktop Header)...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    }, sessionId);
    await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }, sessionId);
    await new Promise(r => setTimeout(r, 2500));

    const shotHeader = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: 1440, height: 110, scale: 1 }
    }, sessionId);
    fs.writeFileSync('scratch/home_header_nav.png', Buffer.from(shotHeader.data, 'base64'));
    console.log('Saved scratch/home_header_nav.png');

    // Copy to artifact directory
    const artDir = 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a';
    fs.copyFileSync('scratch/projects_hero_desktop.png', `${artDir}/projects_hero_desktop.png`);
    fs.copyFileSync('scratch/projects_hero_mobile.png', `${artDir}/projects_hero_mobile.png`);
    fs.copyFileSync('scratch/home_header_nav.png', `${artDir}/home_header_nav.png`);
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
