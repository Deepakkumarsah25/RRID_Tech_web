const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

// Search for all CSS rules with b1f2161 in the original elementor css
const critMatches = [...html.matchAll(/\.elementor-876[^{]*b1f2161[^{]*\{([^}]+)\}/gi)];
console.log('Original b1f2161 styles:');
critMatches.forEach(m => console.log(m[0]));

// And for 3c10e02
const critMatches2 = [...html.matchAll(/\.elementor-876[^{]*3c10e02[^{]*\{([^}]+)\}/gi)];
console.log('Original 3c10e02 styles:');
critMatches2.forEach(m => console.log(m[0]));

// And for 08eead6
const critMatches3 = [...html.matchAll(/\.elementor-876[^{]*08eead6[^{]*\{([^}]+)\}/gi)];
console.log('Original 08eead6 styles:');
critMatches3.forEach(m => console.log(m[0]));
