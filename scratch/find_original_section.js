const fs = require('fs');

for (let i = 1; i <= 16; i++) {
    const f = `scratch/matched_transcript_line_${i}.json`;
    if (!fs.existsSync(f)) continue;
    const str = fs.readFileSync(f, 'utf8');
    try {
        const obj = JSON.parse(str);
        const text = JSON.stringify(obj);
        console.log(`Line ${i}: length ${str.length}, parsed successfully.`);
        if (str.includes('Why Choose RID Tech Pvt Ltd')) {
            console.log(`  -> Contains "Why Choose RID Tech Pvt Ltd"!`);
        }
    } catch (e) {
        console.log(`Line ${i}: error parsing JSON:`, e.message);
    }
}
