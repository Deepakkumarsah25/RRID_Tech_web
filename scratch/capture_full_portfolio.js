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
    '--window-size=1440,1080'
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

    console.log('Navigating to http://127.0.0.1:3000/projects ...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 1080,
      deviceScaleFactor: 1,
      mobile: false
    }, sessionId);
    await send('Page.navigate', { url: 'http://127.0.0.1:3000/projects' }, sessionId);
    await new Promise(r => setTimeout(r, 3000));

    // 1. Capture Header & Showcase Top (Nishad & RID Tech)
    await send('Runtime.evaluate', {
      expression: `document.getElementById('featured-projects').scrollIntoView({ behavior: 'instant', block: 'start' });`
    }, sessionId);
    await new Promise(r => setTimeout(r, 1200));

    const shotShowcaseTop = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
    fs.writeFileSync('scratch/portfolio_showcase_top.png', Buffer.from(shotShowcaseTop.data, 'base64'));
    console.log('Saved scratch/portfolio_showcase_top.png');

    // 2. Scroll to VIP Party & Apps
    await send('Runtime.evaluate', {
      expression: `document.getElementById('project-vipparty').scrollIntoView({ behavior: 'instant', block: 'start' });`
    }, sessionId);
    await new Promise(r => setTimeout(r, 1200));

    const shotShowcaseMid = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
    fs.writeFileSync('scratch/portfolio_showcase_mid.png', Buffer.from(shotShowcaseMid.data, 'base64'));
    console.log('Saved scratch/portfolio_showcase_mid.png');

    // 3. Scroll to VKS App & Danamil & Bottom Banner
    await send('Runtime.evaluate', {
      expression: `document.getElementById('project-vks-app').scrollIntoView({ behavior: 'instant', block: 'start' });`
    }, sessionId);
    await new Promise(r => setTimeout(r, 1200));

    const shotShowcaseBottom = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
    fs.writeFileSync('scratch/portfolio_showcase_bottom.png', Buffer.from(shotShowcaseBottom.data, 'base64'));
    console.log('Saved scratch/portfolio_showcase_bottom.png');

    // 4. Mobile View of Showcase
    console.log('Capturing mobile view of showcase...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    }, sessionId);
    await send('Runtime.evaluate', {
      expression: `document.getElementById('featured-projects').scrollIntoView({ behavior: 'instant', block: 'start' });`
    }, sessionId);
    await new Promise(r => setTimeout(r, 1500));

    const shotShowcaseMobile = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
    fs.writeFileSync('scratch/portfolio_showcase_mobile.png', Buffer.from(shotShowcaseMobile.data, 'base64'));
    console.log('Saved scratch/portfolio_showcase_mobile.png');

    // Copy to artifact directory
    const artDir = 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a';
    fs.copyFileSync('scratch/portfolio_showcase_top.png', `${artDir}/portfolio_showcase_top.png`);
    fs.copyFileSync('scratch/portfolio_showcase_mid.png', `${artDir}/portfolio_showcase_mid.png`);
    fs.copyFileSync('scratch/portfolio_showcase_bottom.png', `${artDir}/portfolio_showcase_bottom.png`);
    fs.copyFileSync('scratch/portfolio_showcase_mobile.png', `${artDir}/portfolio_showcase_mobile.png`);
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
