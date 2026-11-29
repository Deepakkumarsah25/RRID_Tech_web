const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const p = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--enable-logging=stderr',
  '--v=1',
  'http://127.0.0.1:3000/'
]);

let output = '';
p.stderr.on('data', d => output += d);
setTimeout(() => {
  p.kill();
  console.log('Chrome stderr (first 1000 chars):', output.slice(0, 1000));
}, 3000);
