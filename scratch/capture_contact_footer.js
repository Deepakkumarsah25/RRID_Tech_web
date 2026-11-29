const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9227',
  '--window-size=1366,900',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9227/json');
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
      await new Promise(r => setTimeout(r, 1500));

      // Scroll into view of contact_us
      await send('Runtime.evaluate', {
        expression: `document.querySelector('#contact_us').scrollIntoView({ behavior: 'instant', block: 'start' });`
      });
      await new Promise(r => setTimeout(r, 600));
      let res = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/snap_contact_us.png', Buffer.from(res.data, 'base64'));

      // Scroll into view of footer
      await send('Runtime.evaluate', {
        expression: `document.querySelector('footer').scrollIntoView({ behavior: 'instant', block: 'start' });`
      });
      await new Promise(r => setTimeout(r, 600));
      res = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/snap_footer.png', Buffer.from(res.data, 'base64'));

      console.log('Saved contact_us and footer snapshots!');
      ws.close();
      cp.kill();
    };
  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 3000);
