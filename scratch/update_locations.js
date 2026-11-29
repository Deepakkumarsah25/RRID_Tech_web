const fs = require('fs');

const filesToUpdate = [
  'models/contactModel.js',
  'models/siteModel.js',
  'views/partials/footer.ejs',
  'views/home.ejs',
  'index.html',
  'public/contact-preview.html',
  'public/footer-preview.html',
  'public/query-test.html'
];

filesToUpdate.forEach(file => {
  if (!fs.existsSync(file)) return console.log(`File not found: ${file}`);
  let content = fs.readFileSync(file, 'utf8');
  const before = content;

  // Replace various forms of Bhubaneswar, Odisha
  content = content.replace(/Bhubaneswar,\s*Odisha,\s*India/gi, 'Indrapuri, Bhopal, MP');
  content = content.replace(/Bhubaneswar,\s*Odisha/gi, 'Indrapuri, Bhopal, MP');

  if (content !== before) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated location in: ${file}`);
  } else {
    console.log(`No changes made to: ${file}`);
  }
});
