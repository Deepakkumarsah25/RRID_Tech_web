const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9232',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9232/json');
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
            return {
              readyState: document.readyState,
              form: document.getElementById('rid-query-form') ? true : false,
              allForms: Array.from(document.forms).map(f => f.id || f.className)
            };
          })()`,
          returnByValue: true
        }
      }));
    };

    ws.onmessage = (event) => {
      console.log('Result:', JSON.stringify(JSON.parse(event.data), null, 2));
      ws.close();
      cp.kill();
    };
  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 3000);
