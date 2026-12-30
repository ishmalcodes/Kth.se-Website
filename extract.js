const fs = require('fs');
const html = fs.readFileSync('aieys_people.html', 'utf8');
const names = [];
// Assuming names are in <h3> or specific h-tags in the original site
let matches = html.match(/<h3(?: [^>]+)?>([^<]+)<\/h3>/gi);
if (matches) {
    matches.forEach(m => {
        let name = m.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
        if (name) names.push(name);
    });
}
console.log("Scraped", names.length, "names (<h3>)");
fs.writeFileSync('names.json', JSON.stringify(names, null, 2));

// check local list
const local = require('./generate_profiles.js');
// wait, generate_profiles doesn't export. We'll just regex it.
const js = fs.readFileSync('generate_profiles.js', 'utf8');
const localNames = [];
let localMatches = js.match(/name:\s*['"]([^'"]+)['"]/g);
if (localMatches) {
    localMatches.forEach(m => {
        localNames.push(m.replace(/name:\s*['"]/g, '').replace(/['"]$/, ''));
    });
}
console.log("Local has", localNames.length, "names");

// Find missing
const missing = names.filter(n => !localNames.includes(n));
console.log("Missing (potential candidates):");
missing.forEach(n => console.log(n));
fs.writeFileSync('missing.json', JSON.stringify(missing, null, 2));
