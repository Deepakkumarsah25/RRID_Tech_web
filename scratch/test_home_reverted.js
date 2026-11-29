const http = require('http');

http.get('http://localhost:3000/', (res) => {
    console.log('Status Code:', res.statusCode);
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log('Body length:', data.length);
        console.log('Has elementor-element-a83837e:', data.includes('elementor-element-a83837e'));
        console.log('Has Why Choose RID Tech:', data.includes('Why Choose RID Tech'));
        console.log('Has why-choose.css:', data.includes('why-choose.css'));
        console.log('Has why-choose.js:', data.includes('why-choose.js'));
    });
}).on('error', err => {
    console.error('Error:', err.message);
});
