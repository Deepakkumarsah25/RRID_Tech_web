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

async function debug() {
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
    await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }, sessionId);
    await new Promise(r => setTimeout(r, 3000));

    const res = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const title = document.querySelector('.elementor-element-cda2bed h1');
          const titleBox = title ? title.getBoundingClientRect() : null;
          const hero = document.querySelector('.elementor-element-b1f2161');
          const heroBox = hero ? hero.getBoundingClientRect() : null;
          const bodyStyle = title ? window.getComputedStyle(title) : null;
          const wrapStyle = hero ? window.getComputedStyle(hero) : null;

          return {
            titleText: title ? title.innerText : null,
            titleBox,
            heroBox,
            titleColor: bodyStyle ? bodyStyle.color : null,
            titleDisplay: bodyStyle ? bodyStyle.display : null,
            titleVisibility: bodyStyle ? bodyStyle.visibility : null,
            titleOpacity: bodyStyle ? bodyStyle.opacity : null,
            titleZIndex: bodyStyle ? bodyStyle.zIndex : null,
            heroWidth: wrapStyle ? wrapStyle.width : null,
            heroHeight: wrapStyle ? wrapStyle.height : null,
            scrollX: window.scrollX,
            scrollY: window.scrollY
          };
        })()
      `,
      returnByValue: true
    }, sessionId);

    console.log('Title Debug Output:', JSON.stringify(res.result.value, null, 2));
    ws.close();
  } finally {
    chromeProc.kill();
  }
}

debug().catch(console.error);
