const https = require('https');

const options = {
    hostname: 'aieys.com',
    port: 443,
    path: '/people/asrin.html',
    method: 'GET',
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache'
    }
};

const req = https.request(options, (res) => {
    console.log('statusCode:', res.statusCode);
    let data = '';
    res.on('data', (d) => {
        data += d;
    });
    res.on('end', () => {
        console.log('Got data length:', data.length);
        if (data.length > 0) {
            console.log('Preview:', data.substring(0, 500));
        }
    });
});

req.on('error', (e) => {
    console.error(e);
});
req.end();
