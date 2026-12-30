const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    for (const f of fs.readdirSync(dir)) {
        const full = path.join(dir, f);
        if (fs.statSync(full).isDirectory()) {
            if (!['node_modules', '.git'].includes(f)) results = results.concat(walk(full));
        } else if (f.endsWith('.html')) {
            results.push(full);
        }
    }
    return results;
}

const files = walk(__dirname);
let count = 0;
for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    const original = content;
    // Remove any <li> that contains a link to deadlock-mystery or Society.html
    content = content.replace(/<li[^>]*>[\s\S]*?deadlock-mystery[\s\S]*?<\/li>\s*/gi, '');
    content = content.replace(/<li[^>]*>[\s\S]*?Society\.html[\s\S]*?<\/li>\s*/gi, '');
    if (content !== original) {
        fs.writeFileSync(file, content);
        count++;
        console.log('Updated:', path.relative(__dirname, file));
    }
}
console.log(`\nDone. Updated navbar in ${count} files.`);
