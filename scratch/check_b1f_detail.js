const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

// Find all style tags that contain b1f2161 or rid-hero
const matches = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
matches.forEach((m, idx) => {
  if (m[1].includes('b1f2161') || m[1].includes('rid-hero')) {
    console.log(`=== Style match ${idx} ===`);
    console.log(m[0].substring(0, 500));
  }
});

// Also find the HTML for b1f2161
const idx = html.indexOf('<section class="elementor-section elementor-top-section elementor-element elementor-element-b1f2161');
console.log('HTML section index:', idx);
if (idx !== -1) {
  console.log(html.substring(idx, idx + 1200));
}
