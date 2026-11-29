const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

async function getWs() {
    for (let i = 0; i < 30; i++) {
        try {
            const d = await new Promise((res, rej) => http.get('http://127.0.0.1:9222/json/version', r => {
                let b = ''; r.on('data', c => b += c); r.on('end', () => res(JSON.parse(b)));
            }).on('error', rej));
            if (d.webSocketDebuggerUrl) return d.webSocketDebuggerUrl;
        } catch (e) {}
        await new Promise(r => setTimeout(r, 200));
    }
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
        '--headless=new', '--remote-debugging-port=9222', '--disable-gpu', '--window-size=1440,900'
    ]);

    try {
        const wsUrl = await getWs();
        const ws = new WebSocket(wsUrl);
        await new Promise(r => ws.onopen = r);

        const { targetId } = await sendCDP(ws, 'Target.createTarget', { url: 'about:blank' });
        const { sessionId } = await sendCDP(ws, 'Target.attachToTarget', { targetId, flatten: true });

        const sendSession = (method, params = {}) => sendCDP(ws, method, params, sessionId);

        await sendSession('Page.enable');
        await sendSession('Runtime.enable');

        // 1. Home Page Hero Screenshot
        console.log('Navigating to Home...');
        await sendSession('Page.navigate', { url: 'http://127.0.0.1:3000/' });
        await new Promise(r => setTimeout(r, 2000));

        const homePositions = await sendSession('Runtime.evaluate', {
            expression: `(function() {
                const heading = document.querySelector('.elementor-element-cda2bed');
                const logo = document.querySelector('.fd-logo');
                const hero = document.querySelector('.elementor-element-b1f2161');
                const left = document.querySelector('.elementor-element-3c10e02');
                const right = document.querySelector('.elementor-element-08eead6');
                return {
                    logoLeft: logo ? Math.round(logo.getBoundingClientRect().left) : null,
                    headingLeft: heading ? Math.round(heading.getBoundingClientRect().left) : null,
                    leftWidth: left ? Math.round(left.getBoundingClientRect().width) : null,
                    rightLeft: right ? Math.round(right.getBoundingClientRect().left) : null,
                    heroWidth: hero ? Math.round(hero.getBoundingClientRect().width) : null
                };
            })()`,
            returnByValue: true
        });
        console.log('Home Hero Positions:', homePositions.result.value);

        const homeShot = await sendSession('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync('scratch/home_hero_fixed.png', Buffer.from(homeShot.data, 'base64'));
        console.log('Saved scratch/home_hero_fixed.png');

        // 2. About Page Top Screenshot (Hero & Stats)
        console.log('Navigating to About...');
        await sendSession('Page.navigate', { url: 'http://127.0.0.1:3000/about' });
        await new Promise(r => setTimeout(r, 2000));

        const aboutShot1 = await sendSession('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync('scratch/about_hero_live.png', Buffer.from(aboutShot1.data, 'base64'));
        console.log('Saved scratch/about_hero_live.png');

        // 3. About Page Team Section Screenshot
        await sendSession('Runtime.evaluate', {
            expression: `(function() {
                const team = document.querySelector('.rid-about-team-sec');
                if (team) team.scrollIntoView({ behavior: 'instant', block: 'start' });
            })()`
        });
        await new Promise(r => setTimeout(r, 1000));

        const aboutShot2 = await sendSession('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync('scratch/about_team_live.png', Buffer.from(aboutShot2.data, 'base64'));
        console.log('Saved scratch/about_team_live.png');

        // 4. About Page Process & Capabilities Screenshot
        await sendSession('Runtime.evaluate', {
            expression: `(function() {
                const proc = document.querySelector('.rid-about-process-sec');
                if (proc) proc.scrollIntoView({ behavior: 'instant', block: 'start' });
            })()`
        });
        await new Promise(r => setTimeout(r, 1000));

        const aboutShot3 = await sendSession('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync('scratch/about_process_live.png', Buffer.from(aboutShot3.data, 'base64'));
        console.log('Saved scratch/about_process_live.png');

        ws.close();
    } finally {
        chrome.kill();
    }
}

run().catch(console.error);
