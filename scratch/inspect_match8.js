const fs = require('fs');

const d = JSON.parse(fs.readFileSync('scratch/trans_match_8.json', 'utf8'));
console.log('Match 8 keys:', Object.keys(d));
console.log('Step index:', d.step_index);
console.log('Content preview:');
if (d.content && d.content.parts) {
    for (const p of d.content.parts) {
        console.log('Part keys:', Object.keys(p));
        if (p.text) {
            console.log('Text length:', p.text.length);
            console.log('Text start:', p.text.substring(0, 300));
        }
    }
}
