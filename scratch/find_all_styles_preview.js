const fs = require('fs');
const preview = fs.readFileSync('public/contact-preview.html', 'utf8');
const allStyles = [...preview.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
console.log('Styles count in preview:', allStyles.length);
allStyles.forEach((s, i) => {
  console.log(`Style ${i}: length ${s[1].length}, preview: ${s[1].substring(0, 200)}`);
});
