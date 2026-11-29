const fs = require('fs');

const d = fs.readFileSync('scratch/d3816_raw.txt', 'utf8');
const lines = d.split(/\r?\n/);
lines.slice(-10).forEach(l => console.log(JSON.stringify(l)));
