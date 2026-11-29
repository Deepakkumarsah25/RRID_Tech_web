const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testResolution(w, h, name) {
  return new Promise((resolve) => {
    const cp = spawn(chromePath, [
      '--headless=new',
      `--window-size=${w},${h}`,
      `--screenshot=scratch/res_${name}.png`,
      'http://127.0.0.1:3000/'
    ]);
    cp.on('close', () => {
      console.log(`Saved res_${name}.png (${w}x${h})`);
      resolve();
    });
  });
}

(async () => {
  await testResolution(1920, 1080, '1080p');
  await testResolution(1440, 900, 'laptop');
  await testResolution(1280, 720, 'small_laptop');
  await testResolution(768, 1024, 'tablet');
  await testResolution(390, 844, 'mobile');
})();
