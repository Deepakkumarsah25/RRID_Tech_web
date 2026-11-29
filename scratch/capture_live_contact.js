const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9234',
  '--window-size=1366,900',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9234/json');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.url.includes('3000'));
    if (!pageTab) {
      cp.kill();
      return;
    }

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    ws.onopen = async () => {
      await new Promise(r => setTimeout(r, 1500));
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: {
          expression: `document.querySelector('#contact_us').scrollIntoView({ behavior: 'instant', block: 'start' });`
        }
      }));

      setTimeout(() => {
        ws.send(JSON.stringify({
          id: 2,
          method: 'Page.captureScreenshot',
          params: { format: 'png' }
        }));
      }, 600);
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id === 2 && msg.result && msg.result.data) {
        fs.writeFileSync('C:/Users/HP/Desktop/RIDweb/scratch/live_homepage_contact.png', Buffer.from(msg.result.data, 'base64'));
        console.log('Saved scratch/live_homepage_contact.png');
        ws.close();
        cp.kill();
      }
    };
  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 2500);
