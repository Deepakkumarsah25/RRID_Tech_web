const fs = require('fs');

const d = fs.readFileSync('scratch/d3819_raw.txt', 'utf8');
const lines = d.split('\n');
console.log('Total lines in d3819_raw:', lines.length);
console.log('Last 20 lines of d3819_raw:');
lines.slice(-20).forEach(l => console.log(l));
