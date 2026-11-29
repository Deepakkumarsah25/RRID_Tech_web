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
    const chromeProc = spawn(chromePath, ['--headless=new', '--remote-debugging-port=9577', '--disable-gpu', '--no-sandbox']);
    let targets = null;
    for (let i = 0; i < 15; i++) {
        await new Promise(r => setTimeout(r, 300));
        try {
            targets = await getJson('http://127.0.0.1:9577/json/list');
            if (targets && targets.length) break;
        } catch (e) {}
    }

    const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    function send(method, params) { return cdpSend(ws, msgId++, method, params); }

    await send('Page.enable');
    await send('Runtime.enable');

    // Desktop
    await send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2500));

    const deskInfo = await send('Runtime.evaluate', {
        expression: `
            (() => {
                const img = document.querySelector('.rid-welcome-img');
                if (!img) return { found: false };
                img.scrollIntoView({ behavior: 'instant', block: 'center' });
                const r = img.getBoundingClientRect();
                return { found: true, complete: img.complete, naturalWidth: img.naturalWidth, width: r.width, height: r.height };
            })()
        `,
        returnByValue: true
    });
    console.log('Desktop Welcome Img:', JSON.stringify(deskInfo.result.value));
    await new Promise(r => setTimeout(r, 600));

    const deskShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'welcome_section_desktop_verified.png'), Buffer.from(deskShot.data, 'base64'));
    console.log('Saved welcome_section_desktop_verified.png');

    // Mobile
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await new Promise(r => setTimeout(r, 500));
    await send('Runtime.evaluate', {
        expression: 'const img = document.querySelector(".rid-welcome-img"); if (img) img.scrollIntoView({ behavior: "instant", block: "start" });'
    });
    await new Promise(r => setTimeout(r, 600));

    const mobShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'welcome_section_mobile_verified.png'), Buffer.from(mobShot.data, 'base64'));
    console.log('Saved welcome_section_mobile_verified.png');

    ws.close();
    chromeProc.kill();
}

run().catch(err => { console.error(err); process.exit(1); });
