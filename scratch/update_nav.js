const fs = require('fs');
const path = require('path');

const srcImg = 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a/projects_hero_devices_1795432174643.jpg';
const destPublic = 'public/assets/images/projects-hero-devices.png';
const destAssets = 'assets/images/projects-hero-devices.png';

fs.copyFileSync(srcImg, destPublic);
if (fs.existsSync('assets/images')) {
  fs.copyFileSync(srcImg, destAssets);
}
console.log('Copied hero image successfully to', destPublic);

['views/home.ejs', 'index.html'].forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  let count = 0;
  content = content.replace(/<a class="fd-nav-link" href="\/blogs\/">Course<\/a>/g, () => {
    count++;
    return '<a class="fd-nav-link" href="/projects">Projects</a>';
  });
  content = content.replace(/<a class="fd-mobile-link" href="\/blogs\/">Course<\/a>/g, () => {
    count++;
    return '<a class="fd-mobile-link" href="/projects">Projects</a>';
  });
  fs.writeFileSync(f, content, 'utf8');
  console.log(`Updated ${count} links in ${f}`);
});
