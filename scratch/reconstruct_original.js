const fs = require('fs');

function extractLines(content, startNum, endNum) {
    const lines = content.replace(/\r/g, '').split('\n');
    const result = [];
    const prefixRegex = /^(\d+):\s?(.*)$/;
    
    for (const line of lines) {
        const m = line.match(prefixRegex);
        if (m) {
            const num = parseInt(m[1], 10);
            if (num >= startNum && num <= endNum) {
                result.push({ num, text: m[2] });
            }
        }
    }
    return result;
}

const d3816 = fs.readFileSync('scratch/d3816_raw.txt', 'utf8');
const d3819 = fs.readFileSync('scratch/d3819_raw.txt', 'utf8');

const part1 = extractLines(d3816, 5117, 5350);
const part2 = extractLines(d3819, 5351, 5386);

console.log('Part1 count:', part1.length, 'from', part1[0]?.num, 'to', part1[part1.length - 1]?.num);
console.log('Part2 count:', part2.length, 'from', part2[0]?.num, 'to', part2[part2.length - 1]?.num);

const allLines = [...part1, ...part2];
console.log('Total extracted lines:', allLines.length);

// Verify sequence has no gaps
let hasGap = false;
for (let i = 0; i < allLines.length; i++) {
    if (allLines[i].num !== 5117 + i) {
        console.error(`Gap detected at index ${i}: expected ${5117 + i}, got ${allLines[i].num}`);
        hasGap = true;
        break;
    }
}

if (!hasGap) {
    console.log('PERFECT! Continuous sequence of lines from 5117 to 5386 with ZERO gaps!');
    // Reconstruct raw HTML text with \r\n
    const originalHtml = allLines.map(l => l.text).join('\r\n');
    console.log('Reconstructed original HTML length:', originalHtml.length);
    console.log('First 200 chars:\n', originalHtml.substring(0, 200));
    console.log('Last 200 chars:\n', originalHtml.substring(originalHtml.length - 200));
    fs.writeFileSync('scratch/original_elementor_section.html', originalHtml, 'utf8');
    console.log('Saved scratch/original_elementor_section.html');
}
