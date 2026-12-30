const fs = require('fs');
const html = fs.readFileSync('people.html', 'utf8');
const js = fs.readFileSync('generate_profiles.js', 'utf8');

const linesH = html.split('\n');
linesH.forEach((l, i) => { if (l.includes('img: enc') && !l.includes('assets/images')) console.log("HTML:", i, l); });

const linesJ = js.split('\n');
linesJ.forEach((l, i) => { if (l.includes('img:') && !l.includes('assets/images') && !l.includes('PLACEHOLDER') && !l.includes('.svg')) console.log("JS:", i, l); });
