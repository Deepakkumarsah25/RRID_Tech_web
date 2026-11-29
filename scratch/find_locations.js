const fs = require('fs');
const path = require('path');

function searchDir(dir, pattern, results = []) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    if (f === 'node_modules' || f === '.git' || f === 'scratch') continue;
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      searchDir(full, pattern, results);
    } else if (/\.(html|ejs|js|json|css|md)$/i.test(f)) {
      const content = fs.readFileSync(full, 'utf8');
      if (pattern.test(content)) {
        results.push(full);
      }
    }
  }
  return results;
}

const matches = searchDir('.', /(Bhubaneswar|Odisha)/i);
console.log('Files containing Bhubaneswar/Odisha:', matches);
matches.forEach(m => {
  const lines = fs.readFileSync(m, 'utf8').split('\n');
  lines.forEach((line, idx) => {
    if (/(Bhubaneswar|Odisha)/i.test(line)) {
      console.log(`${m}:${idx + 1}: ${line.trim()}`);
    }
  });
});
