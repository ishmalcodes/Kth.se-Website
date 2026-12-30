const fs = require('fs');
const html = fs.readFileSync('people.html', 'utf8');
const js = fs.readFileSync('generate_profiles.js', 'utf8');

const htmlMisses = [];
html.split('\n').forEach((l, i) => { if (l.includes('img: enc') && !l.includes('assets/images')) htmlMisses.push({ line: i + 1, text: l.trim() }); });

const jsMisses = [];
js.split('\n').forEach((l, i) => { if (l.includes('img:') && !l.includes('assets/images') && !l.includes('PLACEHOLDER') && !l.includes('.svg')) jsMisses.push({ line: i + 1, text: l.trim() }); });

fs.writeFileSync('misses.json', JSON.stringify({ htmlMisses, jsMisses }, null, 2));
