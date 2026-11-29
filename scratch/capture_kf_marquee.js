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
    const chromeProc = spawn(chromePath, ['--headless=new', '--remote-debugging-port=9522', '--disable-gpu', '--no-sandbox']);
    let targets = null;
    for (let i = 0; i < 15; i++) {
        await new Promise(r => setTimeout(r, 300));
        try {
            targets = await getJson('http://127.0.0.1:9522/json/list');
            if (targets && targets.length) break;
        } catch (e) {}
    }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    function send(method, params) { return cdpSend(ws, msgId++, method, params); }

    await send('Page.enable');
    await send('Runtime.enable');

    // 1. Mobile View (390x844)
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2500));

    const mobEval = await send('Runtime.evaluate', {
        expression: `
            (() => {
                const kf = document.querySelector('.elementor-element-7c44803');
                if (kf) kf.scrollIntoView({ behavior: 'instant', block: 'start' });
                const marquee = document.getElementById('rid-kf-mobile-marquee');
                const track = marquee ? marquee.querySelector('.rid-kf-track') : null;
                return {
                    marqueeExists: !!marquee,
                    marqueeDisplay: marquee ? window.getComputedStyle(marquee).display : null,
                    animationName: track ? window.getComputedStyle(track).animationName : null,
                    cardCount: track ? track.querySelectorAll('.rid-kf-card').length : 0
                };
            })()
        `,
        returnByValue: true
    });
    console.log('Mobile Marquee Check:', JSON.stringify(mobEval.result.value));
    await new Promise(r => setTimeout(r, 1200)); // let marquee move slightly so we see it in motion!

    const mobShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'key_features_marquee_mobile.png'), Buffer.from(mobShot.data, 'base64'));
    console.log('Saved key_features_marquee_mobile.png');

    // 2. Desktop View (1366x900)
    await send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
    await new Promise(r => setTimeout(r, 500));

    const deskEval = await send('Runtime.evaluate', {
        expression: `
            (() => {
                const kf = document.querySelector('.elementor-element-7c44803');
                if (kf) kf.scrollIntoView({ behavior: 'instant', block: 'start' });
                const marquee = document.getElementById('rid-kf-mobile-marquee');
                const row1 = document.querySelector('.elementor-element-4162aad');
                return {
                    marqueeDisplayOnDesktop: marquee ? window.getComputedStyle(marquee).display : null,
                    row1DisplayOnDesktop: row1 ? window.getComputedStyle(row1).display : null
                };
            })()
        `,
        returnByValue: true
    });
    console.log('Desktop Check:', JSON.stringify(deskEval.result.value));
    await new Promise(r => setTimeout(r, 500));

    const deskShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'key_features_desktop_untouched.png'), Buffer.from(deskShot.data, 'base64'));
    console.log('Saved key_features_desktop_untouched.png');

    ws.close();
    chromeProc.kill();
}

run().catch(err => { console.error(err); process.exit(1); });
