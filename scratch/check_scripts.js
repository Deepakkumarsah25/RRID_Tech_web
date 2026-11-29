const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('views/home.ejs', 'utf8');

const regex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let count = 0;
while ((match = regex.exec(html)) !== null) {
    count++;
    const code = match[1];
    if (code && code.trim()) {
        try {
            // Replace EJS tags if any in script
            const cleanCode = code.replace(/<%[\s\S]*?%>/g, '"ejs_val"');
            new vm.Script(cleanCode);
        } catch (e) {
            console.error(`Script #${count} Error: ${e.message}`);
            const lines = code.split('\n');
            console.error('Around error:\n', lines.slice(-10).join('\n'));
        }
    }
}
console.log(`Validated ${count} script tags in views/home.ejs.`);
