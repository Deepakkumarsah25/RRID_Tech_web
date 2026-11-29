const http = require('http');

http.get('http://localhost:3000/about', res => {
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
        console.log('Status:', res.statusCode);
        console.log('Hero has uploaded engineers image:', d.includes('about-hero-engineers.jpg'));
        console.log('Terminal window removed:', !d.includes('rid-ab-terminal-window'));
        console.log('ENGINEERING STUDIO & CULTURE removed:', !d.includes('ENGINEERING STUDIO & CULTURE'));
        console.log('OUR PURPOSE & MISSION removed:', !d.includes('OUR PURPOSE & MISSION'));
        console.log('You Envision section still exists:', d.includes('You Envision'));
        console.log('Capabilities has tech pills:', d.includes('rid-ab-cap-tech-pills'));
        console.log('Contains Python in caps:', d.includes('Python, LLM Integrations'));
        console.log('Total capabilities cards:', (d.match(/class="rid-ab-cap-mockup-card"/g) || []).length);
    });
});
