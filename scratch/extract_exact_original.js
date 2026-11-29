const fs = require('fs');

function inspectLine(filename) {
    const raw = fs.readFileSync(filename, 'utf8');
    const parsed = JSON.parse(raw);
    console.log('Keys in parsed object:', Object.keys(parsed));
    
    // Search recursively in parsed object for the section text
    function findSection(obj) {
        if (!obj) return null;
        if (typeof obj === 'string') {
            if (obj.includes('elementor-element-a83837e') && obj.includes('elementor-element-7b47743')) {
                return obj;
            }
            if (obj.includes('elementor-element-a83837e')) {
                return obj;
            }
        } else if (Array.isArray(obj)) {
            for (const item of obj) {
                const res = findSection(item);
                if (res) return res;
            }
        } else if (typeof obj === 'object') {
            for (const key of Object.keys(obj)) {
                const res = findSection(obj[key]);
                if (res) return res;
            }
        }
        return null;
    }

    const res = findSection(parsed);
    if (res) {
        console.log(`Found section in ${filename}! String length:`, res.length);
        const idx = res.indexOf('<section class="has_eae_slider elementor-section elementor-top-section elementor-element elementor-element-a83837e');
        if (idx !== -1) {
            console.log('Exact start tag found at index:', idx);
            fs.writeFileSync('scratch/extracted_from_' + filename.replace(/[^a-zA-Z0-9]/g, '_') + '.txt', res.substring(idx));
        } else {
            console.log('Start tag not exact. First 200 chars:', res.substring(0, 200));
        }
    }
}

inspectLine('scratch/matched_transcript_line_8.json');
inspectLine('scratch/matched_transcript_line_14.json');
