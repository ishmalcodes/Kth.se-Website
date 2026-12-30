const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, 'assets', 'images');
const images = fs.readdirSync(imgDir);

function findBestMatch(oldPath) {
    let origFilename = oldPath.split(/[\\/]/).pop().replace(/%20/g, ' ');
    if (origFilename === 'Dr. Heena.jpeg') origFilename = 'Dr. Heena.jpeg';

    if (images.includes(origFilename)) return origFilename;
    const noSpace = origFilename.replace(/\s+/g, '');
    if (images.includes(noSpace)) return noSpace;
    const lower = origFilename.toLowerCase();
    let found = images.find(img => img.toLowerCase() === lower);
    if (found) return found;

    let nameWithoutExt = path.parse(origFilename).name.toLowerCase().trim();
    found = images.find(img => path.parse(img).name.toLowerCase().trim() === nameWithoutExt);
    if (found) return found;

    nameWithoutExt = nameWithoutExt.replace(/\s+/g, '');
    found = images.find(img => path.parse(img).name.toLowerCase().replace(/\s+/g, '') === nameWithoutExt);
    if (found) return found;

    // fallbacks
    found = images.find(img => {
        let n = path.parse(img).name.toLowerCase().replace(/\s+/g, '');
        return n.includes(nameWithoutExt) || nameWithoutExt.includes(n);
    });
    if (found) return found;

    return null;
}

let htmlContent = fs.readFileSync('people.html', 'utf8');
let htmlMisses = 0;
htmlContent = htmlContent.replace(/img:\s*enc\(['"](.*?)['"]\)/g, (match, p1) => {
    let bestMatch = findBestMatch(p1);
    if (bestMatch) {
        return `img: enc("./assets/images/${bestMatch}")`;
    }
    htmlMisses++;
    console.log("No match found for", p1, "in people.html");
    return match;
});
fs.writeFileSync('people.html', htmlContent);

let jsContent = fs.readFileSync('generate_profiles.js', 'utf8');
let jsMisses = 0;
jsContent = jsContent.replace(/img:\s*['"](.*?)['"]/g, (match, p1) => {
    if (p1.includes('<svg') || p1 === 'PLACEHOLDER' || match.includes('.svg')) return match;
    let bestMatch = findBestMatch(p1);
    if (bestMatch) {
        return `img: "../assets/images/${bestMatch}"`;
    }
    jsMisses++;
    console.log("No match found for", p1, "in generate_profiles.js");
    return match;
});
fs.writeFileSync('generate_profiles.js', jsContent);

console.log(`Finished processing. HTML misses: ${htmlMisses}, JS misses: ${jsMisses}`);
