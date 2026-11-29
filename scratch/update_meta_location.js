const fs = require('fs');

const files = ['views/partials/head.ejs', 'views/home.ejs', 'index.html'];

for (const f of files) {
    if (!fs.existsSync(f)) continue;
    let content = fs.readFileSync(f, 'utf8');

    content = content.replace(/<meta content="IN-WB" name="geo\.region"\/>/g, '<meta content="IN-MP" name="geo.region"/>');
    content = content.replace(/<meta content="Kolkata" name="geo\.placename"\/>/g, '<meta content="Indrapuri, Bhopal, MP" name="geo.placename"/>');
    content = content.replace(/<meta content="22\.5359546,88\.3814125" name="geo\.position"\/>/g, '<meta content="23.2332,77.4641" name="geo.position"/>');
    content = content.replace(/<meta content="22\.5359546,88\.3814125" name="ICBM"\/>/g, '<meta content="23.2332,77.4641" name="ICBM"/>');
    content = content.replace(/<meta content="22\.537920" property="place:location:latitude"\/>/g, '<meta content="23.233200" property="place:location:latitude"/>');
    content = content.replace(/<meta content="88\.383180" property="place:location:longitude"\/>/g, '<meta content="77.464100" property="place:location:longitude"/>');
    content = content.replace(/<meta content="Kolkata" property="business:contact_data:locality"\/>/g, '<meta content="Indrapuri, Bhopal" property="business:contact_data:locality"/>');
    content = content.replace(/<meta content="700039" property="business:contact_data:postal_code"\/>/g, '<meta content="462022" property="business:contact_data:postal_code"/>');

    // Update alt text
    content = content.replace(/Company in Kolkata/g, 'Company in Indrapuri, Bhopal, MP');

    fs.writeFileSync(f, content, 'utf8');
    console.log(`Updated location meta tags in ${f}`);
}
