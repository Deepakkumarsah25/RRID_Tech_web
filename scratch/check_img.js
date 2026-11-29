const { spawn } = require('child_process');
const http = require('http');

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
    '--window-size=1440,900'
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
  await new Promise(r => setTimeout(r, 2000));

  const info = await send('Runtime.evaluate', {
    expression: `(() => {
      const img = document.querySelector('.rid-q-illustration');
      const col = document.querySelector('.rid-q-illustration-col');
      const card = document.querySelector('.rid-q-illustration-card');
      return {
        img: img ? {
          display: getComputedStyle(img).display,
          width: getComputedStyle(img).width,
          height: getComputedStyle(img).height,
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          rect: img.getBoundingClientRect()
        } : null,
        col: col ? {
          display: getComputedStyle(col).display,
          rect: col.getBoundingClientRect()
        } : null,
        card: card ? {
          display: getComputedStyle(card).display,
          rect: card.getBoundingClientRect()
        } : null
      };
    })()`,
    returnByValue: true
  }, sessionId);

  console.log(JSON.stringify(info.result.value, null, 2));
  ws.close();
  c.kill();
}

run().catch(console.error);
