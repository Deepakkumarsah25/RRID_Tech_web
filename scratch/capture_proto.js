const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9233',
  '--window-size=1366,900',
  'http://127.0.0.1:3000/query-test.html'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9233/json');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.url.includes('query-test.html'));
    if (!pageTab) {
      cp.kill();
      return;
    }

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    ws.onopen = () => {
      setTimeout(() => {
        ws.send(JSON.stringify({
          id: 1,
          method: 'Page.captureScreenshot',
          params: { format: 'png' }
        }));
      }, 800);
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id === 1 && msg.result && msg.result.data) {
        fs.writeFileSync('C:/Users/HP/Desktop/RIDweb/scratch/test_prototype.png', Buffer.from(msg.result.data, 'base64'));
        console.log('Saved scratch/test_prototype.png');
        ws.close();
        cp.kill();
      }
    };
  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 2500);
