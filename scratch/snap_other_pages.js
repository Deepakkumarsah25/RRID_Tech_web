const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function snap(url, filename) {
  return new Promise((resolve) => {
    const cp = spawn(chromePath, [
      '--headless=new',
      '--window-size=1366,900',
      `--screenshot=${filename}`,
      url
    ]);
    cp.on('close', resolve);
  });
}

(async () => {
  await snap('http://127.0.0.1:3000/about', 'C:/Users/HP/Desktop/RIDweb/scratch/about_page.png');
  await snap('http://127.0.0.1:3000/contact', 'C:/Users/HP/Desktop/RIDweb/scratch/contact_page.png');
  console.log('Saved about_page.png and contact_page.png');
})();
