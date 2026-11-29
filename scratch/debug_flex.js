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

async function debugFlex() {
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
          const hero = document.querySelector('.elementor-element-b1f2161');
          const col = document.querySelector('.elementor-element-3c10e02');
          const title = document.querySelector('.elementor-element-cda2bed h1');

          const hStyle = window.getComputedStyle(hero);
          const cStyle = window.getComputedStyle(col);
          const tStyle = window.getComputedStyle(title);

          const hBox = hero.getBoundingClientRect();
          const cBox = col.getBoundingClientRect();
          const tBox = title.getBoundingClientRect();

          return {
            hero: {
              box: hBox,
              display: hStyle.display,
              justifyContent: hStyle.justifyContent,
              alignItems: hStyle.alignItems,
              paddingLeft: hStyle.paddingLeft,
              flexDirection: hStyle.flexDirection
            },
            col: {
              box: cBox,
              display: cStyle.display,
              width: cStyle.width,
              maxWidth: cStyle.maxWidth,
              marginLeft: cStyle.marginLeft,
              marginRight: cStyle.marginRight,
              alignItems: cStyle.alignItems,
              textAlign: cStyle.textAlign
            },
            title: {
              box: tBox,
              textAlign: tStyle.textAlign,
              marginLeft: tStyle.marginLeft
            }
          };
        })()
      `,
      returnByValue: true
    }, sessionId);

    console.log('Flex Diagnostics:', JSON.stringify(res.result.value, null, 2));
    ws.close();
  } finally {
    chromeProc.kill();
  }
}

debugFlex().catch(console.error);
