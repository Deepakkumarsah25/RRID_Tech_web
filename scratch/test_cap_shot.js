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

async function run() {
    const chromeProc = spawn(chromePath, [
        '--headless=new',
        '--remote-debugging-port=9339',
        '--disable-gpu',
        '--no-sandbox'
    ]);

    await new Promise(r => setTimeout(r, 1200));

    const targets = await getJson('http://127.0.0.1:9339/json/list');
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    function send(method, params) {
        return cdpSend(ws, msgId++, method, params);
    }

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', {
        width: 1366,
        height: 900,
        deviceScaleFactor: 1,
        mobile: false
    });

    console.log('Navigating to http://localhost:3000/about ...');
    await send('Page.navigate', { url: 'http://localhost:3000/about' });
    await new Promise(r => setTimeout(r, 2500));

    // Scroll directly to .rid-ab-caps-showcase
    const evalRes = await send('Runtime.evaluate', {
        expression: `
            (() => {
                const el = document.querySelector(".rid-ab-caps-showcase");
                const y = el.getBoundingClientRect().top + window.scrollY;
                window.scrollTo(0, y - 50);
                return { y, scrollY: window.scrollY };
            })()
        `,
        returnByValue: true
    });
    console.log('Scrolled to:', evalRes.result.value);
    await new Promise(r => setTimeout(r, 800));

    const capsShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'about_capabilities_clean_cards_desktop.png'), Buffer.from(capsShot.data, 'base64'));
    console.log('Saved about_capabilities_clean_cards_desktop.png');

    ws.close();
    chromeProc.kill();
    console.log('Done!');
}

run().catch(err => {
    console.error(err);
    process.exit(1);
});

