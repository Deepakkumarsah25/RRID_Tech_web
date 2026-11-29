const fs = require('fs');
const readline = require('readline');

const transcriptPath = 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a/.system_generated/logs/transcript_full.jsonl';
const rl = readline.createInterface({ input: fs.createReadStream(transcriptPath) });

rl.on('line', (line) => {
    try {
        const item = JSON.parse(line);
        if (item.step_index === 3816 || item.step_index === 3818 || item.step_index === 3819) {
            fs.writeFileSync(`scratch/step_${item.step_index}_full.json`, line, 'utf8');
            console.log(`Saved step_${item.step_index}_full.json, length:`, line.length);
        }
    } catch(e) {}
});

rl.on('close', () => {
    console.log('Done extracting steps 3816, 3818, 3819');
});
