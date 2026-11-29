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
    const chromeProc = spawn(chromePath, ['--headless=new', '--remote-debugging-port=9566', '--disable-gpu', '--no-sandbox']);
    let targets = null;
    for (let i = 0; i < 15; i++) {
        await new Promise(r => setTimeout(r, 300));
        try {
            targets = await getJson('http://127.0.0.1:9566/json/list');
            if (targets && targets.length) break;
        } catch (e) {}
    }

    const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    function send(method, params) { return cdpSend(ws, msgId++, method, params); }

    await send('Page.enable');
    await send('Runtime.enable');
    // Standard Laptop 1366x768 viewport
    await send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 768, deviceScaleFactor: 1, mobile: false });

    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2500));

    const check = await send('Runtime.evaluate', {
        expression: `
            (() => {
                const dd = document.querySelector('.fd-megamenu-dropdown');
                if (dd) {
                    dd.style.opacity = '1';
                    dd.style.visibility = 'visible';
                    dd.style.pointerEvents = 'auto';
                    dd.style.transform = 'translateX(-50%) translateY(0)';
                }
                const ecomTab = document.querySelector('.fd-mm-tab[data-panel="ecommerce"]');
                if (ecomTab) ecomTab.dispatchEvent(new Event('mouseenter'));
                const waBtn = document.querySelector('#fd-panel-ecommerce .fd-mm-whatsapp');
                const waRect = waBtn ? waBtn.getBoundingClientRect() : null;
                return {
                    viewportHeight: window.innerHeight,
                    waBtnBottom: waRect ? waRect.bottom : null,
                    waBtnVisibleInsideViewport: waRect ? (waRect.bottom <= window.innerHeight && waRect.top >= 0) : false
                };
            })()
        `,
        returnByValue: true
    });
    console.log('Custom E-Commerce MegaMenu check (1366x768):', JSON.stringify(check.result.value));
    await new Promise(r => setTimeout(r, 600));

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'ecommerce_megamenu_fixed.png'), Buffer.from(shot.data, 'base64'));
    console.log('Saved ecommerce_megamenu_fixed.png');

    ws.close();
    chromeProc.kill();
}

run().catch(err => { console.error(err); process.exit(1); });
