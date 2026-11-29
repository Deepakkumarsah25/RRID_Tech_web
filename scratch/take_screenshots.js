const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\40aac945-9c50-401e-90b1-9e5a94c26f5a';

async function startChrome(port = 9333) {
    const chromeProc = spawn(chromePath, [
        '--headless=new',
        '--remote-debugging-port=' + port,
        '--disable-gpu',
        '--no-sandbox',
        '--hide-scrollbars'
    ], { stdio: 'ignore' });

    for (let i = 0; i < 20; i++) {
        try {
            await new Promise(r => setTimeout(r, 200));
            const json = await getJson(`http://127.0.0.1:${port}/json/version`);
            if (json && json.webSocketDebuggerUrl) {
                return { proc: chromeProc, wsUrl: json.webSocketDebuggerUrl };
            }
        } catch (e) {}
    }
    throw new Error('Chrome failed to start');
}

function getJson(url) {
    return new Promise((resolve, reject) => {
        http.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
            });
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

async function capture() {
    console.log('Starting headless Chrome...');
    const { proc } = await startChrome(9333);

    const targets = await getJson('http://127.0.0.1:9333/json/list');
    const pageTarget = targets.find(t => t.type === 'page') || targets[0];
    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

    await new Promise((resolve) => ws.addEventListener('open', resolve));

    let msgId = 1;
    function send(method, params) {
        return cdpSend(ws, msgId++, method, params);
    }

    await send('Page.enable');
    await send('DOM.enable');
    await send('Runtime.enable');

    console.log('Navigating to http://localhost:3000/ ...');
    await send('Page.navigate', { url: 'http://localhost:3000/' });

    // Wait 3s for page load
    await new Promise(r => setTimeout(r, 3000));

    // Remove preloader & fix any overlays
    await send('Runtime.evaluate', {
        expression: `
            document.querySelectorAll('.theplus-preloader, [style*="z-index:-99999"]').forEach(e => e.remove());
        `
    });

    // 1. Desktop Screenshot
    console.log('Configuring desktop viewport (1366x1000)...');
    await send('Emulation.setDeviceMetricsOverride', {
        width: 1366,
        height: 1000,
        deviceScaleFactor: 1,
        mobile: false
    });

    // Get absolute document position of #client_reviews
    const deskBox = await send('Runtime.evaluate', {
        expression: `
            (() => {
                const el = document.getElementById('client_reviews');
                if (!el) return null;
                const rect = el.getBoundingClientRect();
                return {
                    x: rect.left + window.scrollX,
                    y: rect.top + window.scrollY,
                    width: rect.width,
                    height: rect.height
                };
            })()
        `,
        returnByValue: true
    });

    console.log('Desktop #client_reviews box:', deskBox.result.value);
    const dBox = deskBox.result.value;

    const deskShot = await send('Page.captureScreenshot', {
        format: 'png',
        clip: {
            x: Math.round(dBox.x),
            y: Math.round(dBox.y),
            width: Math.round(dBox.width),
            height: Math.round(dBox.height),
            scale: 1
        },
        captureBeyondViewport: true
    });

    const deskFile = path.join(artifactDir, 'testimonials_desktop_verified.png');
    fs.writeFileSync(deskFile, Buffer.from(deskShot.data, 'base64'));
    console.log('Saved desktop screenshot to:', deskFile);

    // 2. Mobile Screenshot
    console.log('Configuring mobile viewport (390x844)...');
    await send('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 1,
        mobile: true
    });
    await new Promise(r => setTimeout(r, 800));

    const mobBox = await send('Runtime.evaluate', {
        expression: `
            (() => {
                const el = document.getElementById('client_reviews');
                if (!el) return null;
                const rect = el.getBoundingClientRect();
                return {
                    x: rect.left + window.scrollX,
                    y: rect.top + window.scrollY,
                    width: rect.width,
                    height: Math.min(1600, rect.height)
                };
            })()
        `,
        returnByValue: true
    });

    console.log('Mobile #client_reviews box:', mobBox.result.value);
    const mBox = mobBox.result.value;

    const mobShot = await send('Page.captureScreenshot', {
        format: 'png',
        clip: {
            x: Math.round(mBox.x),
            y: Math.round(mBox.y),
            width: Math.round(mBox.width),
            height: Math.round(mBox.height),
            scale: 1
        },
        captureBeyondViewport: true
    });

    const mobFile = path.join(artifactDir, 'testimonials_mobile_verified.png');
    fs.writeFileSync(mobFile, Buffer.from(mobShot.data, 'base64'));
    console.log('Saved mobile screenshot to:', mobFile);

    ws.close();
    proc.kill();
    console.log('Screenshots captured successfully!');
}

capture().catch(err => {
    console.error('Error during capture:', err);
    process.exit(1);
});
