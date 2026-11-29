const fs = require('fs');
const readline = require('readline');

const transcriptPath = 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a/.system_generated/logs/transcript_full.jsonl';
const rl = readline.createInterface({ input: fs.createReadStream(transcriptPath) });

const foundSteps = [];

rl.on('line', (line) => {
    try {
        const item = JSON.parse(line);
        if (item.step_index >= 3800 && item.step_index <= 3850) {
            foundSteps.push({
                step_index: item.step_index,
                type: item.type,
                length: line.length,
                preview: typeof item.content === 'string' ? item.content.substring(0, 100) : ''
            });
            if (line.includes('views/home.ejs') || line.includes('7b47743') || line.includes('a83837e')) {
                fs.writeFileSync(`scratch/step_${item.step_index}.json`, line, 'utf8');
            }
        }
    } catch(e) {}
});

rl.on('close', () => {
    console.log('Found steps count:', foundSteps.length);
    foundSteps.forEach(s => console.log(s.step_index, s.type, s.length, s.preview.replace(/\n/g, ' ')));
});
