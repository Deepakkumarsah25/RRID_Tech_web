const fs = require('fs');

const d = JSON.parse(fs.readFileSync('scratch/trans_match_8.json', 'utf8'));
console.log('d.content type:', typeof d.content);
console.log('d.content keys/structure:', Object.keys(d.content));
console.log('JSON representation:', JSON.stringify(d.content).substring(0, 500));
