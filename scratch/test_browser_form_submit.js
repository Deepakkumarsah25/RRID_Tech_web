const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9231',
  'http://127.0.0.1:3000/'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9231/json');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.url.includes('3000'));
    if (!pageTab) {
      cp.kill();
      return;
    }

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    ws.onopen = () => {
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: {
          expression: `(async () => {
            const form = document.getElementById('rid-query-form');
            if (!form) return { success: false, reason: 'No form' };
            
            form.querySelector('#q-name').value = 'Test User';
            form.querySelector('#q-email').value = 'test@example.com';
            form.querySelector('#q-phone').value = '9876543210';
            form.querySelector('#q-subject').value = 'Web Development';
            form.querySelector('#q-message').value = 'Testing inquiry submission from browser.';
            
            // Dispatch submit event
            const event = new Event('submit', { bubbles: true, cancelable: true });
            form.dispatchEvent(event);
            
            // Wait 1 second for fetch to resolve
            await new Promise(r => setTimeout(r, 1000));
            
            const alertBox = document.getElementById('rid-q-alert');
            return {
              success: true,
              alertDisplay: alertBox ? alertBox.style.display : null,
              alertText: alertBox ? alertBox.innerText : null
            };
          })()`,
          awaitPromise: true,
          returnByValue: true
        }
      }));
    };

    ws.onmessage = (event) => {
      console.log('Form submission result:', JSON.stringify(JSON.parse(event.data), null, 2));
      ws.close();
      cp.kill();
    };
  } catch (e) {
    console.error(e);
    cp.kill();
  }
}, 2500);
