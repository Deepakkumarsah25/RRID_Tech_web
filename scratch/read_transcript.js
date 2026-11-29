const fs = require('fs');
const lines = fs.readFileSync('C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a/.system_generated/logs/transcript.jsonl', 'utf8').split('\n').filter(Boolean);

for (let i = 0; i < lines.length; i++) {
  const obj = JSON.parse(lines[i]);
  if (obj.step_index >= 1790 && obj.step_index <= 1825) {
    console.log(`Step ${obj.step_index} [${obj.type}] : ${(obj.content || obj.thinking || '').substring(0, 150)}`);
  }
}
