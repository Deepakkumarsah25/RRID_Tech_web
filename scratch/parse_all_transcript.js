const fs = require('fs');
const readline = require('readline');

const transcriptPath = 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a/.system_generated/logs/transcript_full.jsonl';
const rl = readline.createInterface({ input: fs.createReadStream(transcriptPath) });

let count = 0;
rl.on('line', (line) => {
    if (line.includes('a83837e')) {
        count++;
        try {
            const data = JSON.parse(line);
            console.log(`Match ${count}: role=${data.source?.role || data.type}, length=${line.length}`);
            // If this is a tool_response or contains the file content
            const str = JSON.stringify(data);
            if (str.includes('Why Choose RID Tech Pvt Ltd')) {
                console.log(`  -> Has "Why Choose RID Tech Pvt Ltd"`);
                fs.writeFileSync(`scratch/trans_match_${count}.json`, line, 'utf8');
            }
        } catch(e) {}
    }
});

rl.on('close', () => {
    console.log('Total matches examined:', count);
});
