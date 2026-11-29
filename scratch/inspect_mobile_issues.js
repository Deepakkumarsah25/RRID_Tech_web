const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\40aac945-9c50-401e-90b1-9e5a94c26f5a';

function getJson(url) {
    return new Promise((resolve, reject) => {
        http.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => { try { resolve(JSON.parse(data)); } catch (e) { reject(e); } });
        }).on('error', reject);
    });
}

function cdpSend(ws, id, method, params = {}) {
    return new Promise((resolve, reject) => {
        const handler = (evt) => {
            try {
                const msg = JSON.parse(evt.data);
                if (msg.id === id) {
                    ws.removeEventListener('message', handler);
                    if (msg.error) reject(msg.error);
                    else resolve(msg.result);
                }
            } catch (err) { reject(err); }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
    });
}

async function run() {
    const chromeProc = spawn(chromePath, ['--headless=new', '--remote-debugging-port=9515', '--disable-gpu', '--no-sandbox']);
    await new Promise(r => setTimeout(r, 1200));
    const targets = await getJson('http://127.0.0.1:9515/json/list');
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    function send(method, params) { return cdpSend(ws, msgId++, method, params); }

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2500));

    // 1. Test mobile toggle button click
    const toggleInfo = await send('Runtime.evaluate', {
        expression: `
            (() => {
                const btn = document.getElementById('fd-mobile-toggle');
                const menu = document.getElementById('fd-mobile-menu');
                if (!btn || !menu) return { error: 'missing elements' };
                btn.click();
                return {
                    initFlag: window.__ridMobileMenuInit,
                    menuHasOpenClass: menu.classList.contains('fd-open'),
                    menuStyleTransform: window.getComputedStyle(menu).transform
                };
            })()
        `,
        returnByValue: true
    });
    console.log('Mobile toggle test AFTER fix:', JSON.stringify(toggleInfo.result.value));
    await new Promise(r => setTimeout(r, 500));

    const menuShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'mobile_menu_opened_verified.png'), Buffer.from(menuShot.data, 'base64'));
    console.log('Saved mobile_menu_opened_verified.png');

    // Close menu and scroll to Key Features
    await send('Runtime.evaluate', {
        expression: `
            const closeBtn = document.getElementById('fd-mobile-close');
            if (closeBtn) closeBtn.click();
            const kf = document.querySelector('.elementor-element-7c44803');
            if (kf) kf.scrollIntoView({ behavior: 'instant', block: 'start' });
        `
    });
    await new Promise(r => setTimeout(r, 800));

    const kfShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'key_features_mobile_after.png'), Buffer.from(kfShot.data, 'base64'));
    console.log('Saved key_features_mobile_after.png');

    ws.close();
    chromeProc.kill();
}

run().catch(err => { console.error(err); process.exit(1); });
