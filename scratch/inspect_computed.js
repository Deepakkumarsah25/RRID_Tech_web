const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9223',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9223/json');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.url.includes('3000'));
    if (!pageTab) {
      console.log('No page tab found');
      cp.kill();
      return;
    }

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    ws.onopen = () => {
      const evalMsg = {
        id: 1,
        method: 'Runtime.evaluate',
        params: {
          expression: `(() => {
            const el = document.querySelector('.elementor-element-cda2bed');
            const h1 = el ? el.querySelector('h1') : null;
            const b1f = document.querySelector('.elementor-element-b1f2161');
            const sec3c = document.querySelector('.elementor-element-3c10e02');
            const sec08 = document.querySelector('.elementor-element-08eead6');
            return {
              elClasses: el ? el.className : null,
              elTransform: el ? getComputedStyle(el).transform : null,
              elAnimation: el ? getComputedStyle(el).animation : null,
              h1Transform: h1 ? getComputedStyle(h1).transform : null,
              elRect: el ? el.getBoundingClientRect() : null,
              b1fRect: b1f ? b1f.getBoundingClientRect() : null,
              sec3cRect: sec3c ? sec3c.getBoundingClientRect() : null,
              sec08Rect: sec08 ? sec08.getBoundingClientRect() : null,
            };
          })()`,
          returnByValue: true
        }
      };
      ws.send(JSON.stringify(evalMsg));
    };

    ws.onmessage = (event) => {
      console.log('Eval result:', JSON.stringify(JSON.parse(event.data), null, 2));
      ws.close();
      cp.kill();
    };
  } catch (err) {
    console.error('Error:', err);
    cp.kill();
  }
}, 3000);
