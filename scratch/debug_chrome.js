const { spawn } = require('child_process');
const http = require('http');

// Let's use Chrome with remote debugging to inspect the element!
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9222',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9222/json');
    const tabs = await listRes.json();
    console.log('Tabs:', tabs.map(t => ({ title: t.title, url: t.url, ws: t.webSocketDebuggerUrl })));
  } catch (err) {
    console.error('Error fetching tabs:', err);
  } finally {
    cp.kill();
  }
}, 3000);
