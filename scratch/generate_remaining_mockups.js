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
    } catch(e) {}
    await new Promise(r => setTimeout(r, 200));
  }
}

const vippartyAppHtml = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', -apple-system, Roboto, sans-serif; }
  body { width: 1280px; height: 800px; background: linear-gradient(135deg, #0b192c 0%, #1e3e62 100%); display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .mockup-container { display: flex; align-items: center; gap: 60px; max-width: 1100px; }
  .phone-frame { width: 340px; height: 680px; background: #000; border-radius: 46px; padding: 12px; box-shadow: 0 35px 70px rgba(0,0,0,0.6), inset 0 0 0 2px #333; position: relative; }
  .phone-screen { width: 100%; height: 100%; background: #ffffff; border-radius: 36px; overflow: hidden; display: flex; flex-direction: column; }
  .app-header { background: #002b5b; color: white; padding: 36px 18px 16px; display: flex; align-items: center; justify-content: space-between; }
  .app-title { font-size: 16px; font-weight: 800; display: flex; align-items: center; gap: 8px; }
  .app-badge { background: #ea580c; color: white; font-size: 10px; font-weight: bold; padding: 3px 8px; border-radius: 12px; }
  .app-body { padding: 16px; flex: 1; background: #f8fafc; overflow: hidden; display: flex; flex-direction: column; gap: 14px; }
  .vip-id-card { background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%); color: white; border-radius: 16px; padding: 16px; box-shadow: 0 8px 16px rgba(2,132,199,0.3); }
  .vip-id-top { display: flex; justify-content: space-between; font-size: 11px; opacity: 0.9; margin-bottom: 8px; }
  .vip-id-name { font-size: 18px; font-weight: 800; margin-bottom: 4px; }
  .vip-id-num { font-size: 12px; font-family: monospace; opacity: 0.85; }
  .vip-features-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .feat-box { background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px; text-align: center; }
  .feat-icon { font-size: 22px; margin-bottom: 4px; }
  .feat-label { font-size: 12px; font-weight: 700; color: #1e293b; }
  .live-feed-card { background: white; border: 1px solid #e2e8f0; border-radius: 14px; padding: 12px; display: flex; gap: 10px; align-items: center; }
  .live-dot { width: 10px; height: 10px; border-radius: 50%; background: #ef4444; }
  .feed-text h5 { font-size: 13px; color: #0f172a; margin-bottom: 2px; }
  .feed-text p { font-size: 11px; color: #64748b; }
  .hero-info { color: white; flex: 1; }
  .hero-tag { display: inline-block; background: rgba(234,88,12,0.2); color: #fb923c; border: 1px solid rgba(234,88,12,0.4); padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; margin-bottom: 14px; }
  .hero-info h1 { font-size: 38px; font-weight: 900; line-height: 1.2; margin-bottom: 16px; color: #ffffff; }
  .hero-info p { font-size: 16px; color: #94a3b8; line-height: 1.6; margin-bottom: 24px; }
  .pills-list { display: flex; gap: 10px; flex-wrap: wrap; }
  .pill { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); padding: 8px 16px; border-radius: 10px; font-size: 13px; font-weight: 600; color: #e2e8f0; }
</style>
</head>
<body>
  <div class="mockup-container">
    <div class="phone-frame">
      <div class="phone-screen">
        <div class="app-header">
          <div class="app-title">🚩 VIP Party App</div>
          <div class="app-badge">VERIFIED</div>
        </div>
        <div class="app-body">
          <div class="vip-id-card">
            <div class="vip-id-top">
              <span>DIGITAL MEMBERSHIP</span>
              <span>BIHAR STATE</span>
            </div>
            <div class="vip-id-name">Mukesh Sahani Ji Official</div>
            <div class="vip-id-num">VIP-MEMBER-ID #2026-8890</div>
          </div>
          <div class="vip-features-grid">
            <div class="feat-box"><div class="feat-icon">📰</div><div class="feat-label">Live Updates</div></div>
            <div class="feat-box"><div class="feat-icon">👥</div><div class="feat-label">Member Drive</div></div>
            <div class="feat-box"><div class="feat-icon">📍</div><div class="feat-label">Events & Rallies</div></div>
            <div class="feat-box"><div class="feat-icon">🗳️</div><div class="feat-label">Volunteer Desk</div></div>
          </div>
          <div class="live-feed-card">
            <div class="live-dot"></div>
            <div class="feed-text">
              <h5>Mahasammelan Live Rally</h5>
              <p>Gandhi Maidan, Patna &bull; Broadcasting Live</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="hero-info">
      <div class="hero-tag">MOBILE APPLICATION DEVELOPMENT</div>
      <h1>VIP Party Official Mobile Application</h1>
      <p>Custom-engineered high-concurrency Android application built for party workers, volunteers, and digital membership verification across all Bihar districts.</p>
      <div class="pills-list">
        <div class="pill">⚡ Real-time Push Alerts</div>
        <div class="pill">💳 Digital Member ID Card</div>
        <div class="pill">📺 Live Rally Streams</div>
        <div class="pill">🛡️ Secure Architecture</div>
      </div>
    </div>
  </div>
</body>
</html>
`;

const vksAppHtml = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', -apple-system, Roboto, sans-serif; }
  body { width: 1280px; height: 800px; background: linear-gradient(135deg, #064e3b 0%, #022c22 100%); display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .mockup-container { display: flex; align-items: center; gap: 60px; max-width: 1100px; }
  .phone-frame { width: 340px; height: 680px; background: #000; border-radius: 46px; padding: 12px; box-shadow: 0 35px 70px rgba(0,0,0,0.6), inset 0 0 0 2px #333; position: relative; }
  .phone-screen { width: 100%; height: 100%; background: #efeae2; border-radius: 36px; overflow: hidden; display: flex; flex-direction: column; }
  .app-header { background: #075e54; color: white; padding: 36px 18px 14px; display: flex; align-items: center; justify-content: space-between; }
  .app-title { font-size: 16px; font-weight: 800; display: flex; align-items: center; gap: 8px; }
  .app-badge { background: #25d366; color: #075e54; font-size: 10px; font-weight: bold; padding: 3px 8px; border-radius: 12px; }
  .broadcast-bar { background: #128c7e; color: white; padding: 10px 16px; font-size: 12px; display: flex; align-items: center; justify-content: space-between; }
  .broadcast-tag { background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 4px; font-size: 11px; }
  .chat-body { padding: 16px; flex: 1; display: flex; flex-direction: column; gap: 12px; justify-content: flex-end; }
  .bubble-out { align-self: flex-end; max-width: 85%; background: #d9fdd3; padding: 10px 14px; border-radius: 14px 14px 2px 14px; box-shadow: 0 2px 4px rgba(0,0,0,0.06); }
  .bubble-text { font-size: 13px; color: #111b21; line-height: 1.4; margin-bottom: 4px; }
  .bubble-meta { font-size: 10px; color: #667781; text-align: right; display: flex; align-items: center; justify-content: flex-end; gap: 4px; }
  .bubble-in { align-self: flex-start; max-width: 85%; background: #ffffff; padding: 10px 14px; border-radius: 14px 14px 14px 2px; box-shadow: 0 2px 4px rgba(0,0,0,0.06); }
  .stat-card { background: white; padding: 10px 14px; border-radius: 10px; font-size: 11.5px; color: #075e54; font-weight: 700; border: 1px solid #cce8cd; margin-bottom: 8px; text-align: center; }
  .hero-info { color: white; flex: 1; }
  .hero-tag { display: inline-block; background: rgba(37,211,102,0.18); color: #4ade80; border: 1px solid rgba(37,211,102,0.4); padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; margin-bottom: 14px; }
  .hero-info h1 { font-size: 38px; font-weight: 900; line-height: 1.2; margin-bottom: 16px; color: #ffffff; }
  .hero-info p { font-size: 16px; color: #a7f3d0; line-height: 1.6; margin-bottom: 24px; }
  .pills-list { display: flex; gap: 10px; flex-wrap: wrap; }
  .pill { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); padding: 8px 16px; border-radius: 10px; font-size: 13px; font-weight: 600; color: #e2e8f0; }
</style>
</head>
<body>
  <div class="mockup-container">
    <div class="phone-frame">
      <div class="phone-screen">
        <div class="app-header">
          <div class="app-title">💬 VKS App</div>
          <div class="app-badge">SECURE</div>
        </div>
        <div class="broadcast-bar">
          <span>📢 Mass Broadcast List</span>
          <span class="broadcast-tag">14,250 Contacts</span>
        </div>
        <div class="chat-body">
          <div class="stat-card">⚡ Broadcast Dispatched in 0.8s (100% Delivered)</div>
          <div class="bubble-out">
            <div class="bubble-text">📢 Urgent Update: Please join our regional coordination session today at 5:00 PM. Click link below to join.</div>
            <div class="bubble-meta"><span>10:42 AM</span> <span>✓✓</span></div>
          </div>
          <div class="bubble-in">
            <div class="bubble-text">Received loud and clear! All 48 ward teams are notified.</div>
            <div class="bubble-meta"><span>10:43 AM</span></div>
          </div>
        </div>
      </div>
    </div>
    <div class="hero-info">
      <div class="hero-tag">ENTERPRISE CHAT & BULK BROADCAST</div>
      <h1>VKS Real-Time Messaging & Broadcast App</h1>
      <p>High-throughput WhatsApp-style instant messaging and multi-recipient broadcast engine engineered to send announcements to thousands of recipients simultaneously with zero delay.</p>
      <div class="pills-list">
        <div class="pill">📢 Multi-Recipient Broadcast</div>
        <div class="pill">⚡ Sub-Second Delivery</div>
        <div class="pill">🔒 End-to-End Encryption</div>
        <div class="pill">📊 Live Read Receipts</div>
      </div>
    </div>
  </div>
</body>
</html>
`;

const danamilHtml = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', -apple-system, Roboto, sans-serif; }
  body { width: 1280px; height: 800px; background: linear-gradient(135deg, #18181b 0%, #27272a 100%); display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .browser-mockup { width: 1100px; height: 680px; background: #ffffff; border-radius: 20px; box-shadow: 0 35px 80px rgba(0,0,0,0.6); overflow: hidden; display: flex; flex-direction: column; }
  .browser-bar { background: #f4f4f5; border-bottom: 1px solid #e4e4e7; padding: 12px 18px; display: flex; align-items: center; gap: 14px; }
  .dots { display: flex; gap: 6px; }
  .dot { width: 11px; height: 11px; border-radius: 50%; }
  .d-red { background: #ef4444; } .d-yel { background: #f59e0b; } .d-grn { background: #10b981; }
  .url-bar { flex: 1; background: white; border: 1px solid #d4d4d8; border-radius: 8px; padding: 5px 12px; font-family: monospace; font-size: 12px; color: #52525b; }
  .portal-content { flex: 1; display: flex; flex-direction: column; background: #fafafa; }
  .portal-nav { background: #0f172a; color: white; padding: 16px 36px; display: flex; justify-content: space-between; align-items: center; }
  .portal-logo { font-size: 20px; font-weight: 900; letter-spacing: -0.5px; color: #38bdf8; display: flex; align-items: center; gap: 8px; }
  .portal-links { display: flex; gap: 24px; font-size: 13.5px; color: #94a3b8; font-weight: 600; }
  .portal-hero { padding: 40px 36px 30px; display: flex; justify-content: space-between; align-items: center; gap: 40px; background: white; border-bottom: 1px solid #f1f5f9; }
  .hero-left h2 { font-size: 32px; font-weight: 800; color: #0f172a; line-height: 1.25; margin-bottom: 12px; }
  .hero-left p { font-size: 14.5px; color: #64748b; line-height: 1.6; max-width: 500px; margin-bottom: 20px; }
  .hero-cta { display: inline-flex; gap: 12px; }
  .btn-buy { background: #2563eb; color: white; padding: 10px 22px; border-radius: 8px; font-weight: 700; font-size: 13.5px; }
  .btn-catalog { background: #f1f5f9; color: #1e293b; padding: 10px 22px; border-radius: 8px; font-weight: 700; font-size: 13.5px; }
  .hero-metric { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; width: 320px; box-shadow: 0 10px 20px rgba(0,0,0,0.04); }
  .metric-val { font-size: 32px; font-weight: 900; color: #10b981; margin-bottom: 4px; }
  .metric-lbl { font-size: 13px; color: #64748b; font-weight: 600; }
  .products-grid { padding: 24px 36px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
  .p-card { background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; box-shadow: 0 4px 10px rgba(0,0,0,0.02); }
  .p-img-box { height: 90px; background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 32px; margin-bottom: 10px; }
  .p-name { font-size: 13px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
  .p-price { font-size: 14px; font-weight: 800; color: #2563eb; }
</style>
</head>
<body>
  <div class="browser-mockup">
    <div class="browser-bar">
      <div class="dots"><div class="dot d-red"></div><div class="dot d-yel"></div><div class="dot d-grn"></div></div>
      <div class="url-bar">https://danamil.com/commercial-marketing-platform</div>
    </div>
    <div class="portal-content">
      <div class="portal-nav">
        <div class="portal-logo">🏢 DANAMIL E-COMMERCE</div>
        <div class="portal-links"><span>Products</span> <span>Marketing Campaigns</span> <span>Online Sales</span> <span>Analytics</span></div>
      </div>
      <div class="portal-hero">
        <div class="hero-left">
          <h2>Business-Oriented Online Marketing &amp; Sales Platform</h2>
          <p>Engineered to maximize product discovery, conversion funnels, and enterprise merchant order workflows.</p>
          <div class="hero-cta">
            <div class="btn-buy">Explore Product Catalog &rarr;</div>
            <div class="btn-catalog">Sales Analytics</div>
          </div>
        </div>
        <div class="hero-metric">
          <div class="metric-val">+340%</div>
          <div class="metric-lbl">Online Sales &amp; Marketing Conversion Surge</div>
        </div>
      </div>
      <div class="products-grid">
        <div class="p-card"><div class="p-img-box">📦</div><div class="p-name">Commercial Bundle A</div><div class="p-price">₹12,499/-</div></div>
        <div class="p-card"><div class="p-img-box">📈</div><div class="p-name">Marketing Campaign Kit</div><div class="p-price">₹18,999/-</div></div>
        <div class="p-card"><div class="p-img-box">🛍️</div><div class="p-name">Direct Consumer Pack</div><div class="p-price">₹8,799/-</div></div>
        <div class="p-card"><div class="p-img-box">🚀</div><div class="p-name">Enterprise Expansion</div><div class="p-price">₹24,999/-</div></div>
      </div>
    </div>
  </div>
</body>
</html>
`;

async function renderMockup(htmlContent, outputPath) {
  const c = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--window-size=1280,800'
  ]);
  try {
    const wsUrl = await getWs();
    const ws = new WebSocket(wsUrl);
    await new Promise(r => ws.onopen = r);

    function send(m, p = {}, sid) {
      return new Promise((res, rej) => {
        const id = Math.floor(Math.random() * 1000000);
        const h = e => {
          const msg = JSON.parse(e.data);
          if (msg.id === id) {
            ws.removeEventListener('message', h);
            msg.error ? rej(msg.error) : res(msg.result);
          }
        };
        ws.addEventListener('message', h);
        const pl = { id, method: m, params: p };
        if (sid) pl.sessionId = sid;
        ws.send(JSON.stringify(pl));
      });
    }

    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    await send('Page.enable', {}, sessionId);
    await send('Page.setDocumentContent', { frameId: targetId, html: htmlContent }, sessionId);
    await new Promise(r => setTimeout(r, 1500));

    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: 1280, height: 800, scale: 1 }
    }, sessionId);

    fs.writeFileSync(outputPath, Buffer.from(shot.data, 'base64'));
    console.log(`Saved screenshot to ${outputPath}`);
  } catch(e) {
    console.error(`Failed to capture:`, e.message);
  } finally {
    c.kill();
  }
}

async function main() {
  await renderMockup(vippartyAppHtml, 'public/assets/images/project-vipparty-app.png');
  await renderMockup(vksAppHtml, 'public/assets/images/project-vks-app.png');
  await renderMockup(danamilHtml, 'public/assets/images/project-danamil-web.png');
  console.log('All 3 custom mockups generated successfully!');
}

main();
