const fs = require('fs');
const css = fs.readFileSync('public/css/pages.css', 'utf8');

const sIdx = css.indexOf('.rid-f-orb');
console.log('sIdx:', sIdx);
if (sIdx !== -1) {
  console.log(css.substring(sIdx, sIdx + 800));
}
