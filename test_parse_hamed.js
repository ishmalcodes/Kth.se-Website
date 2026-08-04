const fs = require('fs');

const html = fs.readFileSync('d:\\Kth.se website\\hamed_raw.html', 'utf8');

function parse(html) {
    // Strip comments
    const cleanHtml = html.replace(/<!--[\s\S]*?-->/g, '');

    const bioHeaderIndex = cleanHtml.search(/Biography:?/i);
    console.log('bioHeaderIndex without comments:', bioHeaderIndex);
    if (bioHeaderIndex !== -1) {
        const preBio = cleanHtml.substring(bioHeaderIndex);
        console.log('preBio start check:', JSON.stringify(preBio.substring(0, 100)));

        // Search end boundary
        const endBoundary = preBio.search(/<div class="container|<ul|<ol|class="mt-8/i);
        console.log('endBoundary:', endBoundary);
        if (endBoundary !== -1) {
            console.log('Matched text at boundary:', JSON.stringify(preBio.substring(endBoundary, endBoundary + 60)));
        }
    }
}
parse(html);
