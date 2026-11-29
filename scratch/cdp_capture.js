const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

async function getDebuggerUrl(port = 9222) {
    for (let i = 0; i < 30; i++) {
        try {
            const data = await new Promise((resolve, reject) => {
                http.get(`http://127.0.0.1:${port}/json/version`, res => {
                    let raw = '';
                    res.on('data', chunk => raw += chunk);
                    res.on('end', () => resolve(JSON.parse(raw)));
                }).on('error', reject);
            });
            if (data && data.webSocketDebuggerUrl) return data.webSocketDebuggerUrl;
        } catch (e) {
            await new Promise(r => setTimeout(r, 200));
        }
    }
    throw new Error('Chrome remote debugging not ready');
}

function sendCDP(ws, method, params = {}, sessionId = undefined) {
    return new Promise((resolve, reject) => {
        const id = Math.floor(Math.random() * 1000000);
        const handler = (event) => {
            const msg = JSON.parse(event.data);
            if (msg.id === id) {
                ws.removeEventListener('message', handler);
                if (msg.error) reject(msg.error);
                else resolve(msg.result);
            }
        };
        ws.addEventListener('message', handler);
        const payload = { id, method, params };
        if (sessionId) payload.sessionId = sessionId;
        ws.send(JSON.stringify(payload));
    });
}

async function run() {
    const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
        '--headless=new',
        '--remote-debugging-port=9222',
        '--disable-gpu',
        '--window-size=1440,900'
    ]);

    try {
        const wsUrl = await getDebuggerUrl(9222);
        const ws = new WebSocket(wsUrl);
        await new Promise(r => ws.addEventListener('open', r, { once: true }));

        const { targetId } = await sendCDP(ws, 'Target.createTarget', { url: 'about:blank' });
        const { sessionId } = await sendCDP(ws, 'Target.attachToTarget', { targetId, flatten: true });

        const sendSession = (method, params = {}) => sendCDP(ws, method, params, sessionId);

        await sendSession('Page.enable');
        await sendSession('Runtime.enable');

        const pages = [
            { name: 'home_footer', url: 'http://127.0.0.1:3000/' },
            { name: 'about_footer', url: 'http://127.0.0.1:3000/about' },
            { name: 'contact_footer', url: 'http://127.0.0.1:3000/contact' }
        ];

        for (const pg of pages) {
            console.log(`Navigating to ${pg.url}...`);
            await sendSession('Page.navigate', { url: pg.url });
            await new Promise(r => setTimeout(r, 2500));

            const evalRes = await sendSession('Runtime.evaluate', {
                expression: `(function() {
                    const f = document.querySelector('.rid-footer') || document.querySelector('#colophon');
                    if (f) {
                        f.scrollIntoView({ behavior: 'instant', block: 'end' });
                        const canvas = f.querySelector('#rid-footer-particle-canvas');
                        return {
                            footerFound: true,
                            canvasFound: !!canvas,
                            canvasWidth: canvas ? canvas.width : 0,
                            canvasHeight: canvas ? canvas.height : 0
                        };
                    }
                    return { footerFound: false };
                })()`,
                returnByValue: true
            });

            console.log(`${pg.name} status:`, evalRes.result.value);

            await new Promise(r => setTimeout(r, 1200));

            const screenshot = await sendSession('Page.captureScreenshot', { format: 'png' });
            const buf = Buffer.from(screenshot.data, 'base64');
            fs.writeFileSync(`scratch/${pg.name}.png`, buf);
            console.log(`Saved scratch/${pg.name}.png (${buf.length} bytes)`);
        }

        ws.close();
    } finally {
        chrome.kill();
    }
}

run().catch(console.error);
