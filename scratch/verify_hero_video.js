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

    console.log('Navigating to http://127.0.0.1:3000/ ...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 1080,
      deviceScaleFactor: 1,
      mobile: false
    }, sessionId);
    await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }, sessionId);

    // Wait 4s for video to load and begin playback
    await new Promise(r => setTimeout(r, 4000));

    // Verify video element state
    const evalRes = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const vid = document.querySelector('.rid-hero-bg-video');
          const hero = document.querySelector('.elementor-element-b1f2161');
          const divider = document.querySelector('.elementor-element-840e10f');
          const cardsSec = document.querySelector('.elementor-element-39426fb');
          
          const heroRect = hero ? hero.getBoundingClientRect() : null;
          const divRect = divider ? divider.getBoundingClientRect() : null;
          const cardsRect = cardsSec ? cardsSec.getBoundingClientRect() : null;

          return {
            videoFound: !!vid,
            videoSrc: vid ? vid.currentSrc : null,
            paused: vid ? vid.paused : null,
            currentTime: vid ? vid.currentTime : null,
            heroBottom: heroRect ? heroRect.bottom : null,
            dividerTop: divRect ? divRect.top : null,
            cardsTop: cardsRect ? cardsRect.top : null,
            heroHeight: heroRect ? heroRect.height : null
          };
        })()
      `,
      returnByValue: true
    }, sessionId);

    console.log('Video & Layout Diagnostics:', JSON.stringify(evalRes.result.value, null, 2));

    // 1. Capture Desktop Hero with Video
    const shotHero = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: 1440, height: 750, scale: 1 }
    }, sessionId);
    fs.writeFileSync('scratch/hero_video_desktop.png', Buffer.from(shotHero.data, 'base64'));
    console.log('Saved scratch/hero_video_desktop.png');

    // 2. Capture Boundary: Hero bottom + Horizontal divider line + 3 Cards section
    // Scroll so hero bottom and 3 cards are in full view
    await send('Runtime.evaluate', {
      expression: `
        const hero = document.querySelector('.elementor-element-b1f2161');
        window.scrollTo(0, hero.offsetTop + hero.offsetHeight - 350);
      `
    }, sessionId);
    await new Promise(r => setTimeout(r, 1000));

    const shotBoundary = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
    fs.writeFileSync('scratch/hero_video_cards_boundary.png', Buffer.from(shotBoundary.data, 'base64'));
    console.log('Saved scratch/hero_video_cards_boundary.png');

    // 3. Mobile View of Hero Video
    console.log('Capturing mobile view of hero video...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    }, sessionId);
    await send('Runtime.evaluate', { expression: `window.scrollTo(0, 0);` }, sessionId);
    await new Promise(r => setTimeout(r, 2000));

    const shotMobile = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: 390, height: 780, scale: 2 }
    }, sessionId);
    fs.writeFileSync('scratch/hero_video_mobile.png', Buffer.from(shotMobile.data, 'base64'));
    console.log('Saved scratch/hero_video_mobile.png');

    // Copy to artifact directory
    const artDir = 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a';
    fs.copyFileSync('scratch/hero_video_desktop.png', `${artDir}/hero_video_desktop.png`);
    fs.copyFileSync('scratch/hero_video_cards_boundary.png', `${artDir}/hero_video_cards_boundary.png`);
    fs.copyFileSync('scratch/hero_video_mobile.png', `${artDir}/hero_video_mobile.png`);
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
