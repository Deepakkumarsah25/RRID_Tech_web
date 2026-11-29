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

async function captureUrl(url, outputPath) {
  const c = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--window-size=1280,800'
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
    console.log(`Navigating to ${url}...`);
    await send('Page.navigate', { url }, sessionId);
    await new Promise(r => setTimeout(r, 6000));

    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: 1280, height: 800, scale: 1 }
    }, sessionId);

    fs.writeFileSync(outputPath, Buffer.from(shot.data, 'base64'));
    console.log(`Saved screenshot to ${outputPath}`);
  } catch(e) {
    console.error(`Failed to capture ${url}:`, e.message);
  } finally {
    c.kill();
  }
}

async function main() {
  await captureUrl('https://nishadaarakshansankalp.com/', 'public/assets/images/project-nishad.png');
  await captureUrl('https://ridtech.in/', 'public/assets/images/project-ridtech.png');
  await captureUrl('https://vippartyin.onrender.com/', 'public/assets/images/project-vipparty.png');
}

main();
