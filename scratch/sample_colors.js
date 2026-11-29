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

async function inspect() {
  // Copy uploaded image to public
  const src = 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a/.user_uploaded/media_1795433360377_eeea22b1.jpg';
  fs.copyFileSync(src, 'public/assets/images/user_devices.jpg');

  const proc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu'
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

    // Evaluate image sampling via HTML5 Canvas
    const html = `
      <html>
      <body>
        <img id="img" src="http://127.0.0.1:3000/assets/images/user_devices.jpg" />
        <canvas id="cv"></canvas>
      </body>
      </html>
    `;
    await send('Page.navigate', { url: 'data:text/html,' + encodeURIComponent(html) }, sessionId);
    await new Promise(r => setTimeout(r, 1000));

    const result = await send('Runtime.evaluate', {
      expression: `
        new Promise((resolve) => {
          const img = document.getElementById('img');
          img.onload = () => {
            const cv = document.getElementById('cv');
            cv.width = img.naturalWidth;
            cv.height = img.naturalHeight;
            const ctx = cv.getContext('2d');
            ctx.drawImage(img, 0, 0);

            function getRGB(x, y) {
              const p = ctx.getImageData(x, y, 1, 1).data;
              return { r: p[0], g: p[1], b: p[2], hex: '#' + [p[0], p[1], p[2]].map(v => v.toString(16).padStart(2, '0')).join('') };
            }

            resolve({
              topLeft: getRGB(10, 10),
              midLeft: getRGB(10, 330),
              bottomLeft: getRGB(10, 650),
              topMid: getRGB(500, 10),
              topRight: getRGB(1000, 10),
              bottomRight: getRGB(1000, 650),
              width: img.naturalWidth,
              height: img.naturalHeight
            });
          };
        })
      `,
      awaitPromise: true,
      returnByValue: true
    }, sessionId);

    console.log('Sampled colors:', JSON.stringify(result.result.value, null, 2));
    ws.close();
  } finally {
    proc.kill();
  }
}

inspect().catch(console.error);
