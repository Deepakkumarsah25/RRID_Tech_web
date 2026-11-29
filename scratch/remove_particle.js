const fs = require('fs');

// 1. Update views/home.ejs and index.html to remove eae-particle from b1f2161
['views/home.ejs', 'index.html'].forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  
  // Remove eae-particle-yes class and data-eae-particle attribute
  content = content.replace('eae-particle-yes', '');
  content = content.replace(/data-eae-particle='[\s\S]*?'(?=\s+data-eae-slider="24183")/g, '');
  
  fs.writeFileSync(f, content, 'utf8');
  console.log(`Removed eae-particle from ${f}`);
});
