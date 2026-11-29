const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9224',
  '--window-size=1366,900',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9224/json');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.url.includes('3000'));
    if (!pageTab) {
      console.log('No tab found');
      cp.kill();
      return;
    }

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    ws.onopen = () => {
      // Wait 1.5 seconds after load, then take screenshot via DevTools
      setTimeout(() => {
        ws.send(JSON.stringify({
          id: 1,
          method: 'Page.captureScreenshot',
          params: { format: 'png' }
        }));
      }, 1500);
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id === 1 && msg.result && msg.result.data) {
        fs.writeFileSync('scratch/snap_settled.png', Buffer.from(msg.result.data, 'base64'));
        console.log('Saved scratch/snap_settled.png');
        ws.close();
        cp.kill();
      }
    };
  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 3000);
