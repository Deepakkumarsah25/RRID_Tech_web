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

  // 1. Check Home page fonts
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  const homeFonts = await send('Runtime.evaluate', {
    expression: `(() => {
      const body = document.body;
      const h1 = document.querySelector('h1') || document.querySelector('.elementor-heading-title');
      const h2 = document.querySelector('h2');
      const p = document.querySelector('p');
      const btn = document.querySelector('.elementor-button') || document.querySelector('a.btn') || document.querySelector('button');
      return {
        bodyFont: getComputedStyle(body).fontFamily,
        bodySize: getComputedStyle(body).fontSize,
        h1Font: h1 ? getComputedStyle(h1).fontFamily : null,
        h1Size: h1 ? getComputedStyle(h1).fontSize : null,
        h2Font: h2 ? getComputedStyle(h2).fontFamily : null,
        h2Size: h2 ? getComputedStyle(h2).fontSize : null,
        pFont: p ? getComputedStyle(p).fontFamily : null,
        pSize: p ? getComputedStyle(p).fontSize : null,
        btnFont: btn ? getComputedStyle(btn).fontFamily : null,
        btnSize: btn ? getComputedStyle(btn).fontSize : null
      };
    })()`,
    returnByValue: true
  }, sessionId);

  // 2. Check About page fonts
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/about' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  const aboutFonts = await send('Runtime.evaluate', {
    expression: `(() => {
      const body = document.body;
      const h1 = document.querySelector('h1');
      const h2 = document.querySelector('h2');
      const p = document.querySelector('.rid-ab-lead-text') || document.querySelector('p');
      const memberName = document.querySelector('.rid-ab-member-name');
      const memberRole = document.querySelector('.rid-ab-member-role');
      return {
        bodyFont: getComputedStyle(body).fontFamily,
        bodySize: getComputedStyle(body).fontSize,
        h1Font: h1 ? getComputedStyle(h1).fontFamily : null,
        h1Size: h1 ? getComputedStyle(h1).fontSize : null,
        h2Font: h2 ? getComputedStyle(h2).fontFamily : null,
        h2Size: h2 ? getComputedStyle(h2).fontSize : null,
        pFont: p ? getComputedStyle(p).fontFamily : null,
        pSize: p ? getComputedStyle(p).fontSize : null,
        memberNameSize: memberName ? getComputedStyle(memberName).fontSize : null,
        memberRoleSize: memberRole ? getComputedStyle(memberRole).fontSize : null
      };
    })()`,
    returnByValue: true
  }, sessionId);

  // 3. Check Contact page fonts
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/contact' }, sessionId);
  await new Promise(r => setTimeout(r, 2000));
  const contactFonts = await send('Runtime.evaluate', {
    expression: `(() => {
      const body = document.body;
      const h1 = document.querySelector('h1');
      const h2 = document.querySelector('.rid-c-form-header h2') || document.querySelector('h2');
      const p = document.querySelector('.rid-c-subtitle') || document.querySelector('p');
      const label = document.querySelector('.rid-c-ch-label');
      const val = document.querySelector('.rid-c-ch-val');
      const fieldLabel = document.querySelector('.rid-c-field label');
      const input = document.querySelector('.rid-c-input-wrap input');
      const sideText = document.querySelector('.rid-c-side-card p');
      const sideTitle = document.querySelector('.rid-c-side-card h3');
      return {
        bodyFont: getComputedStyle(body).fontFamily,
        bodySize: getComputedStyle(body).fontSize,
        h1Font: h1 ? getComputedStyle(h1).fontFamily : null,
        h1Size: h1 ? getComputedStyle(h1).fontSize : null,
        h2Font: h2 ? getComputedStyle(h2).fontFamily : null,
        h2Size: h2 ? getComputedStyle(h2).fontSize : null,
        pFont: p ? getComputedStyle(p).fontFamily : null,
        pSize: p ? getComputedStyle(p).fontSize : null,
        labelSize: label ? getComputedStyle(label).fontSize : null,
        valSize: val ? getComputedStyle(val).fontSize : null,
        fieldLabelSize: fieldLabel ? getComputedStyle(fieldLabel).fontSize : null,
        inputSize: input ? getComputedStyle(input).fontSize : null,
        sideTitleSize: sideTitle ? getComputedStyle(sideTitle).fontSize : null,
        sideTextSize: sideText ? getComputedStyle(sideText).fontSize : null
      };
    })()`,
    returnByValue: true
  }, sessionId);

  console.log('HOME FONTS:\n', JSON.stringify(homeFonts.result.value, null, 2));
  console.log('ABOUT FONTS:\n', JSON.stringify(aboutFonts.result.value, null, 2));
  console.log('CONTACT FONTS:\n', JSON.stringify(contactFonts.result.value, null, 2));

  ws.close();
  c.kill();
}

run().catch(console.error);
