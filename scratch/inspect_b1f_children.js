const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const start = html.indexOf('data-id="b1f2161"');
console.log('start:', start);

// Let's find the closing div of b1f2161 or next major sibling
const nextSibling = html.indexOf('data-id="36561f0"', start);
console.log('next sibling 36561f0 at:', nextSibling);

const b1fContent = html.substring(start, nextSibling);
console.log('Length of b1fContent:', b1fContent.length);

// Print all headings, text, and images inside b1fContent
const headings = [...b1fContent.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
console.log('Headings in b1f2161:', headings);

const pTags = [...b1fContent.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
console.log('P tags in b1f2161:', pTags);

const imgTags = [...b1fContent.matchAll(/<img[^>]*src=["']([^"']*)["'][^>]*>/gi)].map(m => m[1]);
console.log('Images in b1f2161:', imgTags);

// Find all data-id inside b1fContent
const dataIds = [...b1fContent.matchAll(/data-id="([^"]+)"/g)].map(m => m[1]);
console.log('Data-ids inside b1f2161:', dataIds);
