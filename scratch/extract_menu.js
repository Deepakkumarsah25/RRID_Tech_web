const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'views/partials/header.ejs'), 'utf8');
const panelMatches = [...html.matchAll(/<div class="fd-mm-panel[^"]*" id="(fd-panel-[^"]+)">([\s\S]*?)<div class="fd-mm-panel-footer">/g)];

panelMatches.forEach(m => {
    const id = m[1];
    const body = m[2];
    const titleMatch = body.match(/<h3 class="fd-mm-title">(.*?)<\/h3>/);
    const cards = [...body.matchAll(/<h4 class="fd-mm-card-title">(.*?)<\/h4>\s*<span class="fd-mm-card-type">(.*?)<\/span>/g)].map(c => c[1] + ' (' + c[2] + ')');
    console.log(id, '=>', titleMatch ? titleMatch[1] : '', '| Cards:', JSON.stringify(cards));
});
