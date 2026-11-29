const fs = require('fs');

const d3816 = JSON.parse(fs.readFileSync('scratch/step_3816_full.json', 'utf8'));
const d3819 = JSON.parse(fs.readFileSync('scratch/step_3819_full.json', 'utf8'));

console.log('d3816 content length:', d3816.content.length);
console.log('d3819 content length:', d3819.content.length);

fs.writeFileSync('scratch/d3816_raw.txt', d3816.content, 'utf8');
fs.writeFileSync('scratch/d3819_raw.txt', d3819.content, 'utf8');

console.log('d3816 preview:\n', d3816.content.substring(0, 400));
console.log('d3819 preview:\n', d3819.content.substring(0, 400));
