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
    const chromeProc = spawn(chromePath, ['--headless=new', '--remote-debugging-port=9544', '--disable-gpu', '--no-sandbox']);
    let targets = null;
    for (let i = 0; i < 15; i++) {
        await new Promise(r => setTimeout(r, 300));
        try {
            targets = await getJson('http://127.0.0.1:9544/json/list');
            if (targets && targets.length) break;
        } catch (e) {}
    }

    const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    function send(method, params) { return cdpSend(ws, msgId++, method, params); }

    await send('Page.enable');
    await send('Runtime.enable');

    // 1. Desktop View: /services/website-development (top hero)
    await send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: 'http://localhost:3000/services/website-development' });
    await new Promise(r => setTimeout(r, 2000));

    const heroShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'service_web_hero_desktop.png'), Buffer.from(heroShot.data, 'base64'));
    console.log('Saved service_web_hero_desktop.png');

    // 2. Deep-Link Anchor Jump Test: /services/website-development#php-laravel
    await send('Page.navigate', { url: 'http://localhost:3000/services/website-development#php-laravel' });
    await new Promise(r => setTimeout(r, 2000));

    const anchorCheck = await send('Runtime.evaluate', {
        expression: `
            (() => {
                const el = document.getElementById('php-laravel');
                if (!el) return { found: false };
                const r = el.getBoundingClientRect();
                return {
                    found: true,
                    top: r.top,
                    hasActiveClass: el.classList.contains('rid-srv-active-target')
                };
            })()
        `,
        returnByValue: true
    });
    console.log('Anchor #php-laravel check:', JSON.stringify(anchorCheck.result.value));

    const anchorShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'service_php_laravel_target_desktop.png'), Buffer.from(anchorShot.data, 'base64'));
    console.log('Saved service_php_laravel_target_desktop.png');

    // 3. Mobile View of Service Page
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send('Page.navigate', { url: 'http://localhost:3000/services/ai-consultancy' });
    await new Promise(r => setTimeout(r, 2000));

    const mobShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'service_ai_mobile.png'), Buffer.from(mobShot.data, 'base64'));
    console.log('Saved service_ai_mobile.png');

    ws.close();
    chromeProc.kill();
}

run().catch(err => { console.error(err); process.exit(1); });
