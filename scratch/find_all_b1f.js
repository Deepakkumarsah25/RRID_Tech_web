const fs = require('fs');

const home = fs.readFileSync('views/home.ejs', 'utf8');

const str = 'elementor-element-b1f2161';
let pos = 0;
while ((pos = home.indexOf(str, pos)) !== null && pos !== -1) {
  const start = home.lastIndexOf('<', pos);
  const end = home.indexOf('>', pos);
  const tag = home.substring(start, end + 1);
  console.log(`Match at ${pos}: ${tag.slice(0, 80)}`);
  pos += str.length;
}
