const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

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
        '--remote-debugging-port=9888',
        '--disable-gpu',
        '--no-sandbox'
    ]);

    await new Promise(r => setTimeout(r, 1200));

    const targets = await getJson('http://127.0.0.1:9888/json/list');
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    function send(method, params) {
        return cdpSend(ws, msgId++, method, params);
    }

    await send('Page.enable');
    await send('Runtime.enable');

    await send('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        mobile: true
    });

    console.log('Navigating to http://localhost:3000/#client_reviews');
    await send('Page.navigate', { url: 'http://localhost:3000/#client_reviews' });

    // Wait 3s
    await new Promise(r => setTimeout(r, 3000));

    // Scroll into view
    await send('Runtime.evaluate', {
        expression: 'const el = document.getElementById("client_reviews"); if (el) { el.scrollIntoView({ behavior: "instant", block: "start" }); }'
    });

    await new Promise(r => setTimeout(r, 600));

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\HP\\.gemini\\antigravity\\brain\\40aac945-9c50-401e-90b1-9e5a94c26f5a\\testimonials_mobile_verified.png', Buffer.from(shot.data, 'base64'));
    console.log('Mobile screenshot saved successfully!');

    ws.close();
    chromeProc.kill();
}

run().catch(err => {
    console.error('Error:', err);
    process.exit(1);
});
