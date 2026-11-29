const fs = require('fs');

const d = fs.readFileSync('scratch/d3819_raw.txt', 'utf8');
const lines = d.split('\n');
lines.forEach((line, idx) => {
    if (line.includes('7b47743') || line.includes('our_projects') || line.includes('a83837e')) {
        console.log(`Line in d3819 [${idx}]:`, line.substring(0, 150));
    }
});
