const fs = require('fs');

const d = fs.readFileSync('scratch/d3816_raw.txt', 'utf8');
const lines = d.split('\n');
lines.forEach((line, idx) => {
    if (line.includes('a83837e') || line.includes('Why Choose')) {
        console.log(`Line in d3816 [${idx}]:`, line.substring(0, 150));
    }
});
