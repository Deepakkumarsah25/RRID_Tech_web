const fs = require('fs');

const d = fs.readFileSync('scratch/d3816_raw.txt', 'utf8');
const lines = d.split(/\r?\n/);
const last = lines[lines.length - 1];
console.log('Last line raw:', JSON.stringify(last));
const m = last.match(/^(\d+):\s?(.*)$/);
console.log('Regex match:', m ? [m[1], m[2]] : null);
