const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9226',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9226/json');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.url.includes('3000'));
    if (!pageTab) {
      console.log('No tab found');
      cp.kill();
      return;
    }

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    ws.onopen = () => {
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: {
          expression: `(() => {
            const sections = [
              { name: 'b1f_hero', el: document.querySelector('.elementor-element-b1f2161') },
              { name: 'three_boxes', el: document.querySelector('.elementor-element-39426fb') },
              { name: 'define_us', el: document.querySelector('.elementor-element-2b6410b') },
              { name: 'tech_used', el: document.querySelector('#technologies_used, .elementor-element-0599a25') },
              { name: 'grow_section', el: document.querySelector('.rid-growth-cards-container, .rid-grow-section') },
              { name: 'our_projects', el: document.querySelector('#our_projects') },
              { name: 'contact_us', el: document.querySelector('#contact_us') },
              { name: 'footer', el: document.querySelector('footer, #colophon') }
            ];

            return {
              docHeight: document.documentElement.scrollHeight,
              sections: sections.map(s => {
                if (!s.el) return { name: s.name, exists: false };
                const r = s.el.getBoundingClientRect();
                return {
                  name: s.name,
                  exists: true,
                  top: Math.round(r.top + window.scrollY),
                  bottom: Math.round(r.bottom + window.scrollY),
                  height: Math.round(r.height),
                  width: Math.round(r.width)
                };
              })
            };
          })()`,
          returnByValue: true
        }
      }));
    };

    ws.onmessage = (event) => {
      console.log(JSON.stringify(JSON.parse(event.data), null, 2));
      ws.close();
      cp.kill();
    };
  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 3000);
