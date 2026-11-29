const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9229',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9229/json');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.url.includes('3000'));
    if (!pageTab) {
      cp.kill();
      return;
    }

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    const errors = [];
    const failed404s = [];

    ws.onopen = () => {
      ws.send(JSON.stringify({ id: 1, method: 'Log.enable' }));
      ws.send(JSON.stringify({ id: 2, method: 'Network.enable' }));
      ws.send(JSON.stringify({ id: 3, method: 'Console.enable' }));
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.method === 'Console.messageAdded' && msg.params.message.level === 'error') {
        errors.push(msg.params.message.text);
      }
      if (msg.method === 'Network.responseReceived') {
        const resp = msg.params.response;
        if (resp.status >= 400) {
          failed404s.push(`${resp.status} ${resp.url}`);
        }
      }
    };

    setTimeout(() => {
      console.log('--- CONSOLE ERRORS ---');
      console.log(errors);
      console.log('--- 404/500 NETWORK REQUESTS ---');
      console.log(failed404s);
      ws.close();
      cp.kill();
    }, 2500);

  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 2000);
