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
      const leftCol = document.querySelector('.rid-query-left');
      const detailsRow = document.querySelector('.rid-q-details-row');
      const img = document.querySelector('.rid-q-illustration');
      const formCard = document.querySelector('.rid-q-form-card');
      const trustRow = document.querySelector('.rid-q-trust-row');
      return {
        leftCol: leftCol ? leftCol.getBoundingClientRect() : null,
        detailsRow: detailsRow ? detailsRow.getBoundingClientRect() : null,
        detailsDisplay: detailsRow ? getComputedStyle(detailsRow).display : null,
        detailsFlexDir: detailsRow ? getComputedStyle(detailsRow).flexDirection : null,
        imgVisible: img ? (img.offsetWidth > 0 && img.offsetHeight > 0) : false,
        imgSrc: img ? img.src : null,
        imgRect: img ? img.getBoundingClientRect() : null,
        formCard: formCard ? formCard.getBoundingClientRect() : null,
        trustRow: trustRow ? trustRow.getBoundingClientRect() : null
      };
    })()`,
    returnByValue: true
  }, sessionId);

  console.log('QUERY SECTION METRICS:', JSON.stringify(info.result.value, null, 2));
  ws.close();
  c.kill();
}

run().catch(console.error);
