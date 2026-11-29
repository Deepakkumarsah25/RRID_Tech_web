const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9225',
  '--window-size=1366,900',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9225/json');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.url.includes('3000'));
    if (!pageTab) {
      console.log('No tab found');
      cp.kill();
      return;
    }

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    let msgId = 1;
    function send(method, params = {}) {
      return new Promise((resolve) => {
        const id = msgId++;
        const handler = (event) => {
          const msg = JSON.parse(event.data);
          if (msg.id === id) {
            ws.removeEventListener('message', handler);
            resolve(msg.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    ws.onopen = async () => {
      // Wait for page to settle
      await new Promise(r => setTimeout(r, 1200));

      const scrollPositions = [
        { name: 'sec1_hero', y: 0 },
        { name: 'sec2_welcome', y: 750 },
        { name: 'sec3_grow', y: 1550 },
        { name: 'sec4_techwheel', y: 2400 },
        { name: 'sec5_projects', y: 3300 },
        { name: 'sec6_query', y: 4100 },
        { name: 'sec7_footer', y: 4900 }
      ];

      for (const pos of scrollPositions) {
        await send('Runtime.evaluate', {
          expression: `window.scrollTo({ top: ${pos.y}, behavior: 'instant' });`
        });
        await new Promise(r => setTimeout(r, 400));
        const res = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(`scratch/${pos.name}.png`, Buffer.from(res.data, 'base64'));
        console.log(`Captured scratch/${pos.name}.png at y=${pos.y}`);
      }

      ws.close();
      cp.kill();
      console.log('Done capturing all sections!');
    };
  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 3000);
