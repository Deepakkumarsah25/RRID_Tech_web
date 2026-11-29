const fs = require('fs');

function checkFile(path) {
  if (!fs.existsSync(path)) return console.log('File does not exist:', path);
  const content = fs.readFileSync(path, 'utf8');
  console.log(`${path} contains rid-query-grid:`, content.includes('rid-query-grid'));
}

checkFile('views/home.ejs');
checkFile('index.html');
checkFile('public/css/style.css');
checkFile('public/css/pages.css');
