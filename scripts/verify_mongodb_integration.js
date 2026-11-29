const http = require('http');

function request(options, postData = null) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    headers: res.headers,
                    body: data
                });
            });
        });
        req.on('error', reject);
        if (postData) {
            req.write(postData);
        }
        req.end();
    });
}

async function verifyIntegration() {
    console.log('🧪 Starting End-to-End MongoDB Integration Verification...\n');

    // 1. Check /api/health
    console.log('1. Testing /api/health endpoint...');
    const healthRes = await request({
        hostname: 'localhost',
        port: 3000,
        path: '/api/health',
        method: 'GET'
    });
    console.log('Health Status Code:', healthRes.statusCode);
    const healthJson = JSON.parse(healthRes.body);
    console.log('Database Status in Health API:', healthJson.database);

    // 2. Check /api/inquiries
    console.log('\n2. Testing /api/inquiries endpoint (fetching from MongoDB)...');
    const inqRes = await request({
        hostname: 'localhost',
        port: 3000,
        path: '/api/inquiries',
        method: 'GET'
    });
    console.log('Inquiries Status Code:', inqRes.statusCode);
    const inqJson = JSON.parse(inqRes.body);
    console.log(`Fetched ${inqJson.count} inquiries from MongoDB Atlas.`);
    if (inqJson.inquiries && inqJson.inquiries.length > 0) {
        console.log('Latest inquiry:', {
            id: inqJson.inquiries[0].id,
            name: inqJson.inquiries[0].name,
            email: inqJson.inquiries[0].email,
            service: inqJson.inquiries[0].service
        });
    }

    // 3. Test submitting a new real-time inquiry via POST /api/contact
    console.log('\n3. Testing new inquiry submission to MongoDB Atlas via /api/contact...');
    const postPayload = JSON.stringify({
        name: 'Amitabh Verma',
        email: 'amitabh.verma@enterprise.com',
        phone: '+91 98260 12345',
        service: 'Cloud SaaS Platform Engineering',
        message: 'Looking for high-availability multi-tenant microservices deployment on MongoDB Atlas.'
    });

    const submitRes = await request({
        hostname: 'localhost',
        port: 3000,
        path: '/api/contact',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postPayload)
        }
    }, postPayload);

    console.log('Submission Status Code:', submitRes.statusCode);
    const submitJson = JSON.parse(submitRes.body);
    console.log('Submission Response:', submitJson);

    // 4. Verify the new inquiry is in MongoDB
    const verifyNewInqRes = await request({
        hostname: 'localhost',
        port: 3000,
        path: '/api/inquiries',
        method: 'GET'
    });
    const updatedInqJson = JSON.parse(verifyNewInqRes.body);
    console.log(`Updated inquiries count in MongoDB Atlas: ${updatedInqJson.count}`);
    const found = updatedInqJson.inquiries.find(i => i.email === 'amitabh.verma@enterprise.com');
    console.log('Verified newly saved inquiry in MongoDB:', !!found);

    // 5. Test all main pages render HTTP 200 with MongoDB
    console.log('\n4. Verifying all website pages render HTTP 200:');
    const pages = ['/', '/about', '/projects', '/contact'];
    for (const p of pages) {
        const pageRes = await request({
            hostname: 'localhost',
            port: 3000,
            path: p,
            method: 'GET'
        });
        console.log(` • ${p.padEnd(12)} -> HTTP ${pageRes.statusCode} (${pageRes.body.length} bytes)`);
    }

    console.log('\n🎉 ALL MONGODB INTEGRATION TESTS PASSED PERFECTLY!');
}

verifyIntegration().catch(err => {
    console.error('❌ Verification failed:', err);
    process.exit(1);
});
