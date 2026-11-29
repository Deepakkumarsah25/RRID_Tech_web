const fs = require('fs');

function checkScript(file) {
  const content = fs.readFileSync(file, 'utf8');
  console.log(`${file} contains ambient-background.js:`, content.includes('ambient-background.js'));
  console.log(`${file} contains ambient-background.css:`, content.includes('ambient-background.css'));
}

checkScript('views/home.ejs');
checkScript('views/about.ejs');
checkScript('views/contact.ejs');
checkScript('index.html');
checkScript('views/partials/footer.ejs');
