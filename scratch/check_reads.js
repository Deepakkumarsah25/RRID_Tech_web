const fs = require('fs');

for (let s = 3814; s <= 3835; s++) {
    const f = `scratch/step_${s}.json`;
    if (fs.existsSync(f)) {
        const item = JSON.parse(fs.readFileSync(f, 'utf8'));
        if (typeof item.content === 'string') {
            const m = item.content.match(/Showing lines (\d+)-(\d+) of (\d+)/);
            if (m) {
                console.log(`Step ${s}: Showing lines ${m[1]}-${m[2]} of ${m[3]}`);
            }
        }
    }
}
