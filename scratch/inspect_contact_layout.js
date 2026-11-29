const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9228',
  '--window-size=1366,900',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9228/json');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.url.includes('3000'));
    if (!pageTab) {
      cp.kill();
      return;
    }

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    ws.onopen = () => {
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: {
          expression: `(() => {
            const sec = document.querySelector('#contact_us');
            if (!sec) return 'no #contact_us';
            const grid = sec.querySelector('.rid-contact-grid');
            const leftCol = sec.querySelector('.rid-contact-info-col');
            const rightCol = sec.querySelector('.rid-contact-form-col');
            return {
              secWidth: sec.offsetWidth,
              secDisplay: getComputedStyle(sec).display,
              gridDisplay: grid ? getComputedStyle(grid).display : null,
              gridTemplate: grid ? getComputedStyle(grid).gridTemplateColumns : null,
              gridWidth: grid ? grid.offsetWidth : null,
              leftWidth: leftCol ? leftCol.offsetWidth : null,
              rightWidth: rightCol ? rightCol.offsetWidth : null,
              rightTop: rightCol ? rightCol.offsetTop : null,
              leftTop: leftCol ? leftCol.offsetTop : null,
              parentClasses: sec.parentElement ? sec.parentElement.className : null,
              parentWidth: sec.parentElement ? sec.parentElement.offsetWidth : null
            };
          })()`,
          returnByValue: true
        }
      }));
    };

    ws.onmessage = (event) => {
      console.log('Contact grid layout:', JSON.stringify(JSON.parse(event.data), null, 2));
      ws.close();
      cp.kill();
    };
  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 3000);
