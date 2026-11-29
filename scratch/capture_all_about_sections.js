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
        '--remote-debugging-port=9488',
        '--disable-gpu',
        '--no-sandbox'
    ]);

    await new Promise(r => setTimeout(r, 1200));

    const targets = await getJson('http://127.0.0.1:9488/json/list');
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

    // 1. Hero Section Screenshot (Desktop)
    await send('Runtime.evaluate', {
        expression: 'window.scrollTo(0, 0);'
    });
    await new Promise(r => setTimeout(r, 600));

    const heroShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'about_hero_image_merged_desktop.png'), Buffer.from(heroShot.data, 'base64'));
    console.log('Saved about_hero_image_merged_desktop.png');

    // 2. Video Studio Section (Desktop)
    await send('Runtime.evaluate', {
        expression: 'const el = document.getElementById("studio-engineering"); if (el) el.scrollIntoView({ behavior: "instant", block: "start" });'
    });
    await new Promise(r => setTimeout(r, 600));

    const studioShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'about_studio_clean_spacing_desktop.png'), Buffer.from(studioShot.data, 'base64'));
    console.log('Saved about_studio_clean_spacing_desktop.png');

    // 3. Story Section (Desktop)
    await send('Runtime.evaluate', {
        expression: 'const el = document.querySelector(".rid-ab-story-section"); if (el) el.scrollIntoView({ behavior: "instant", block: "start" });'
    });
    await new Promise(r => setTimeout(r, 600));

    const storyShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'about_story_badge_removed_desktop.png'), Buffer.from(storyShot.data, 'base64'));
    console.log('Saved about_story_badge_removed_desktop.png');

    // 4. Capabilities Cards (Desktop)
    await send('Runtime.evaluate', {
        expression: 'const el = document.querySelector(".rid-ab-caps-showcase"); if (el) el.scrollIntoView({ behavior: "instant", block: "start" });'
    });
    await new Promise(r => setTimeout(r, 600));

    const capsShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'about_capabilities_clean_cards_desktop.png'), Buffer.from(capsShot.data, 'base64'));
    console.log('Saved about_capabilities_clean_cards_desktop.png');

    // 5. Mobile Hero & Video View
    await send('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        mobile: true
    });
    await new Promise(r => setTimeout(r, 500));

    await send('Runtime.evaluate', {
        expression: 'window.scrollTo(0, 0);'
    });
    await new Promise(r => setTimeout(r, 600));

    const mobHeroShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'about_hero_image_merged_mobile.png'), Buffer.from(mobHeroShot.data, 'base64'));
    console.log('Saved about_hero_image_merged_mobile.png');

    ws.close();
    chromeProc.kill();
    console.log('All screenshots captured successfully!');
}

run().catch(err => {
    console.error(err);
    process.exit(1);
});

