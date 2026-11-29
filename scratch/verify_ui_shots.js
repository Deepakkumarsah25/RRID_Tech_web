const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9230',
  '--window-size=1366,900',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9230/json');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.url.includes('3000'));
    if (!pageTab) {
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
      await new Promise(r => setTimeout(r, 1500));

      // 1. Hero Screenshot at top
      let res = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('C:/Users/HP/Desktop/RIDweb/scratch/test_hero_settled.png', Buffer.from(res.data, 'base64'));
      console.log('Saved test_hero_settled.png');

      // 2. Contact Section
      await send('Runtime.evaluate', {
        expression: `document.querySelector('#contact_us').scrollIntoView({ behavior: 'instant', block: 'start' });`
      });
      await new Promise(r => setTimeout(r, 500));
      res = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('C:/Users/HP/Desktop/RIDweb/scratch/test_contact_settled.png', Buffer.from(res.data, 'base64'));
      console.log('Saved test_contact_settled.png');

      // 3. Footer Section
      await send('Runtime.evaluate', {
        expression: `document.querySelector('footer').scrollIntoView({ behavior: 'instant', block: 'start' });`
      });
      await new Promise(r => setTimeout(r, 500));
      res = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('C:/Users/HP/Desktop/RIDweb/scratch/test_footer_settled.png', Buffer.from(res.data, 'base64'));
      console.log('Saved test_footer_settled.png');

      ws.close();
      cp.kill();
    };
  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 3000);
