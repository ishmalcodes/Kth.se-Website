const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

// 1. Extract PEOPLE array from downloaded aieys_people.html
const aieysHtml = fs.readFileSync('aieys_people.html', 'utf8');
const peopleMatch = aieysHtml.match(/const PEOPLE = \[([\s\S]*?)\];/);
if (!peopleMatch) throw new Error("Could not find PEOPLE array in aieys_people.html");

let peopleStr = peopleMatch[1];
// Recreate the people array by parsing it. Since it has `enc`, let's just make it a JS function:
const enc = (p) => encodeURI(p);
const PEOPLE = eval(`[${peopleStr}]`);

// 2. We need to update people.html to have this new PEOPLE array, but with imagery fixed.
// Recall we want images pointing to assets/images
const imagesList = fs.readdirSync(path.join(__dirname, 'assets', 'images'));
function findBestMatch(oldPath) {
    let origFilename = oldPath.split(/[\\/]/).pop().replace(/%20/g, ' ');
    if (origFilename === 'Dr. Heena.jpeg') return 'Dr. Heena.jpeg';
    if (imagesList.includes(origFilename)) return origFilename;
    const noSpace = origFilename.replace(/\s+/g, '');
    if (imagesList.includes(noSpace)) return noSpace;
    const lower = origFilename.toLowerCase();
    let found = imagesList.find(img => img.toLowerCase() === lower);
    if (found) return found;
    let nameWithoutExt = path.parse(origFilename).name.toLowerCase().trim();
    found = imagesList.find(img => path.parse(img).name.toLowerCase().trim() === nameWithoutExt);
    if (found) return found;
    nameWithoutExt = nameWithoutExt.replace(/\s+/g, '');
    found = imagesList.find(img => path.parse(img).name.toLowerCase().replace(/\s+/g, '') === nameWithoutExt);
    if (found) return found;
    found = imagesList.find(img => {
        let n = path.parse(img).name.toLowerCase().replace(/\s+/g, '');
        return n.includes(nameWithoutExt) || nameWithoutExt.includes(n);
    });
    return found || null;
}

PEOPLE.forEach(p => {
    // decode the current image path if needed and find match
    const currentImg = decodeURI(p.img);
    const best = findBestMatch(currentImg);
    if (best) {
        p.img = encodeURI(`./assets/images/${best}`);
    }
});

// Update people.html
let localPeopleHtml = fs.readFileSync('people.html', 'utf8');
localPeopleHtml = localPeopleHtml.replace(/const PEOPLE = \[([\s\S]*?)\];/, `const PEOPLE = ${JSON.stringify(PEOPLE, null, 2).replace(/"(enc\([^)]+\))"/g, '$1')};`);
fs.writeFileSync('people.html', localPeopleHtml);
console.log(`Included ${PEOPLE.length} profiles in people.html`);

// 3. Update the profiles by scraping!
const profileDir = path.join(__dirname, 'people');
fs.mkdirSync(profileDir, { recursive: true });

const placeholderImg = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Crect width='100%25' height='100%25' fill='%23e2e8f0'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-size='16' fill='%2394a3b8' font-family='Arial'%3ENo Photo%3C/text%3E%3C/svg%3E";

function parseHTMLData(html, personName) {
    if (!html) return null;
    const cleanHtml = html.replace(/<!--[\s\S]*?-->/g, '');

    const result = {
        cred: '',
        role: '',
        emails: [],
        skype: '',
        bio: '',
        links: [],
        customButtons: [],
        customButtonsBottom: []
    };

    const credMatch = cleanHtml.match(/<strong>(.*?)<\/strong>/i);
    if (credMatch) result.cred = credMatch[1].trim();

    const roleMatch = cleanHtml.match(/<h1 class="[^"]*text-2[xX]l[^"]*">([\s\S]*?)<\/h1>/i) || cleanHtml.match(/<h1>([\s\S]*?)<\/h1>/i);
    if (roleMatch) result.role = roleMatch[1].replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' ');

    const emailRegex = /href="mailto:([^"]+)"|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6})/g;
    let match;
    const emailsFound = new Set();
    while ((match = emailRegex.exec(cleanHtml)) !== null) {
        const email = match[1] || match[2];
        if (email && !email.toLowerCase().includes('google.com') && !email.toLowerCase().includes('github.com')) {
            emailsFound.add(email.trim().toLowerCase());
        }
    }
    result.emails = Array.from(emailsFound);

    const skypeMatch = cleanHtml.match(/href="skype:([^"?\s]+)/i) || cleanHtml.match(/Skype-ID:\s*(?:<[^>]+>)*\s*([a-zA-Z0-9._-]+)/i);
    if (skypeMatch) result.skype = skypeMatch[1].trim();

    const bioHeaderIndex = cleanHtml.search(/Biography:?/i);
    if (bioHeaderIndex !== -1) {
        const preBio = cleanHtml.substring(bioHeaderIndex);
        const endBoundary = preBio.search(/<div class="container|<ul|<ol|class="mt-8|<!-- ================= ACADEMIC PROFILES/i);
        const bioHtmlBlock = endBoundary !== -1 ? preBio.substring(0, endBoundary) : preBio;

        const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
        let pMatch;
        const paragraphs = [];
        while ((pMatch = pRegex.exec(bioHtmlBlock)) !== null) {
            // Keep exactly as is, without stripping tags to preserve italics/bold/etc.
            const pText = pMatch[1].trim();
            if (pText && !pText.includes('Contact Email') && !pText.includes('Skype-ID')) {
                paragraphs.push(pText);
            } // Removed the generic replace for HTML tags
        }
        if (paragraphs.length > 0) {
            result.bio = paragraphs.map(pText => `<p class="bio-text" style="text-align:justify; margin-bottom:1rem; line-height:1.85;">${pText}</p>`).join('\n');
        }
    }

    const linkRegex = /<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    let linkMatch;
    while ((linkMatch = linkRegex.exec(cleanHtml)) !== null) {
        const url = linkMatch[1];
        const text = linkMatch[2].replace(/<[^>]+>/g, '').trim();
        if (!url.startsWith('mailto:') &&
            !url.startsWith('skype:') &&
            url !== '#' &&
            !url.includes('mail.google.com') &&
            !text.includes('Book Corner') &&
            !text.includes('Recommendation Letter') &&
            !url.includes('index.html') &&
            !url.includes('people.html') &&
            text.length > 2) {
            result.links.push({ text, url });
        }
        if (text.includes('Book Corner')) {
            const targetUrl = url.startsWith('http') ? url : 'https://aieys.com/people/' + url.replace(/^\.\//, '');
            result.customButtons.push({ text, url: targetUrl });
        }
        if (text.includes('Recommendation Letter')) {
            const targetUrl = url.startsWith('http') ? url : 'https://aieys.com/people/' + url.replace(/^\.\//, '');
            result.customButtonsBottom.push({ text, url: targetUrl });
        }
    }

    const buttonRegex = /<button[^>]*onclick="window\.location\.href='([^']*)'[^>]*>([\s\S]*?)<\/button>/gi;
    let btnMatch;
    while ((btnMatch = buttonRegex.exec(cleanHtml)) !== null) {
        const url = btnMatch[1];
        const text = btnMatch[2].replace(/<[^>]+>/g, '').trim();
        if (text.includes('Book Corner')) {
            const targetUrl = url.startsWith('http') ? url : 'https://aieys.com/people/' + url.replace(/^\.\//, '');
            result.customButtons.push({ text, url: targetUrl });
        }
        if (text.includes('Recommendation Letter')) {
            const targetUrl = url.startsWith('http') ? url : 'https://aieys.com/people/' + url.replace(/^\.\//, '');
            result.customButtonsBottom.push({ text, url: targetUrl });
        }
    }

    return result;
}

function generateProfileHTML(p) {
    const emailListHtml = p.emails && p.emails.length > 0
        ? `<div class="profile-emails" style="margin-bottom: 1rem;"><p style="font-weight:700; color:#1e3a8a; margin-bottom:0.5rem; font-size:1.05rem;">Contact Emails:</p>${p.emails.map(e => `<p style="margin-bottom:0.4rem; font-size: 0.95rem;"><a href="mailto:${e}" class="email-link">📧 ${e}</a></p>`).join('\n')}</div>` : '';
    const skypeHtml = p.skype
        ? `<p style="font-size:0.95rem; margin-top:0.5rem; color:#374151; margin-bottom: 1.25rem;"><span class="label" style="font-weight:700; color:#1e3a8a;">Skype-ID:</span> <a href="skype:${p.skype}?chat" class="email-link">${p.skype}</a></p>` : '';
    const customButtonsHtml = p.customButtons && p.customButtons.length > 0
        ? `<div class="custom-buttons-wrap" style="display:flex; justify-content:center; gap:1rem; margin-bottom:1.5rem; flex-wrap:wrap;">${p.customButtons.map(btn => `<a href="${btn.url}" target="_blank" class="custom-profile-btn">${btn.text}</a>`).join('\n')}</div>` : '';
    const linksHtml = p.links && p.links.length > 0
        ? `<div class="profile-section"><h2>External Profiles</h2><ol class="profile-links-list">${p.links.map(l => `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer" class="profile-link">${l.text}</a></li>`).join('\n')}</ol></div>` : '';
    const customButtonsBottomHtml = p.customButtonsBottom && p.customButtonsBottom.length > 0
        ? `<div class="custom-buttons-bottom-wrap" style="display:flex; justify-content:center; gap:1rem; margin-top:2rem; flex-wrap:wrap;">${p.customButtonsBottom.map(btn => `<a href="${btn.url}" target="_blank" class="custom-profile-btn">${btn.text}</a>`).join('\n')}</div>` : '';

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${p.name} &mdash; AIEYS</title>
<meta name="description" content="Profile of ${p.name}, ${p.role || p.group} at AI-Explain You Science (AIEYS).">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Source+Serif+4:text@8..60,400;8..60,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/css/style.css">
<style>*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}body{font-family:'Space Grotesk',sans-serif;background:#f8fafc;color:#1e293b;min-height:100vh}a{cursor:pointer}.profile-page{max-width:860px;margin:0 auto;padding:2.5rem 1.5rem 5rem}.back-btn{display:inline-flex;align-items:center;gap:.5rem;font-size:.9rem;font-weight:600;color:#2563eb;text-decoration:none;margin-bottom:2rem;padding:.45rem .9rem;border:1.5px solid #bfdbfe;border-radius:9999px;background:#eff6ff;transition:background .2s,border-color .2s}.back-btn:hover{background:#dbeafe;border-color:#93c5fd}.profile-card{background:#fff;border-radius:1.25rem;border:1px solid #e2e8f0;box-shadow:0 4px 24px rgba(0,0,0,.06);overflow:hidden}.profile-hero{display:flex;flex-direction:column;align-items:center;padding:3rem 2rem 2rem;background:linear-gradient(160deg,#eff6ff 0%,#fff 60%);border-bottom:1px solid #e2e8f0;text-align:center}.profile-photo-wrap{width:220px;height:220px;border-radius:0.75rem;overflow:hidden;border:4px solid #fff;box-shadow:0 4px 20px rgba(37,99,235,.18);margin-bottom:1.25rem;background:#e2e8f0}.profile-photo-wrap img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}.profile-hero h1{font-size:1.7rem;font-weight:700;color:#1e3a8a;margin-bottom:.3rem;line-height:1.2}.profile-cred{font-size:.95rem;font-weight:600;color:#374151;margin-bottom:.4rem;line-height:1.4}.profile-role-badge{display:inline-block;background:#1e40af;color:#fff;font-size:.82rem;font-weight:600;padding:.35rem 1.1rem;border-radius:9999px;letter-spacing:.02em;margin-top:.5rem}.profile-body{padding:2.25rem 2.5rem}@media(max-width:600px){.profile-body{padding:1.5rem 1.25rem}}.profile-section{margin-bottom:2rem}.profile-section h2{font-family:'Source Serif 4',serif;font-size:1.4rem;font-weight:600;color:#1e3a8a;border-bottom:2px solid #bfdbfe;padding-bottom:.4rem;margin-bottom:1rem}.profile-emails p{font-size:.95rem;color:#374151;margin-bottom:.4rem}.email-link{color:#2563eb;text-decoration:none;font-weight:500;}.email-link:hover{text-decoration:underline;color:#1d4ed8}.bio-text{font-size:1rem;line-height:1.85;color:#374151;text-align:justify}.profile-links-list{margin-left:1.25rem}.profile-links-list li{margin-bottom:.55rem}.profile-link{color:#2563eb;font-weight:500;text-decoration:none;transition:color .2s}.profile-link:hover{color:#1d4ed8;text-decoration:underline}.custom-profile-btn {display: inline-flex; align-items: center; justify-content: center;font-size: .95rem; font-weight: 700; color: #fff; background: #2563eb;padding: .6rem 1.5rem; border-radius: .5rem; text-decoration: none;box-shadow: 0 4px 6px rgba(37,99,235,.2); transition: background .2s;}.custom-profile-btn:hover { background: #1d4ed8; }</style>
</head>
<body>
<a href="#main" style="position:absolute;left:-9999px;top:0;background:#1e40af;color:#fff;padding:.5rem 1rem;z-index:999">Skip to content</a>
<header id="site-header">
  <nav aria-label="Primary">
    <a href="../index.html" class="logo"><span class="dot">Kth</span>&middot;se</a>
    <button class="menu-btn" id="menuBtn" aria-label="Toggle menu" aria-expanded="false" aria-controls="navLinks"><span></span></button>
    <ul class="nav-links" id="navLinks">
      <li><a href="../index.html">Home</a></li>
      <li><a href="../about.html">About us</a></li>
      <li><a href="../people.html" class="active">People</a></li>
      <li><a href="../partners.html">Partners</a></li>
      <li><span class="soon">Blogs<small>coming soon</small></span></li>
      <li><a href="../course.html">Courses</a></li>
      <li><a href="../events.html">Events</a></li>
      <li><a href="../deadlock-mystery ctf.html">DEADLOCK MYSTERY CTF</a></li>
      <li><a href="../Society.html">Innovation Club</a></li>
      <li><a href="../contact.html">Contact us</a></li>
    </ul>
  </nav>
</header>
<main id="main" class="profile-page">
  <a href="../people.html" class="back-btn">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
    Back to People
  </a>
  <div class="profile-card">
    <div class="profile-hero">
      <div class="profile-photo-wrap">
        <!-- Relative image for generated profiles correctly points up a dir to assets -->
        <img src="${p.img.replace('./assets/', '../assets/').replace('./people/img/', '../assets/images/')}" alt="Photo of ${p.name}" onerror="this.onerror=null;this.src='${placeholderImg}';">
      </div>
      <h1>${p.name}</h1>
      <p class="profile-cred">${p.cred || ''}</p>
      <span class="profile-role-badge">${p.group} &mdash; AI-EYS</span>
    </div>
    <div class="profile-body">
      <div class="profile-section">
        <h2>${p.role || p.name}</h2>
        ${customButtonsHtml}
        ${emailListHtml}
        ${skypeHtml}
      </div>
      <div class="profile-section">
        <h2>Biography</h2>
        ${p.bio}
      </div>
      ${linksHtml}
      ${customButtonsBottomHtml}
    </div>
  </div>
</main>
<hr style="margin-top:.5rem;border-color:#e2e8f0"/>
<footer class="text-gray-600 body-font">
  <div class="container px-5 py-2 mx-auto flex items-center sm:flex-row flex-col">
    <a class="flex title-font font-medium items-center md:justify-start justify-center text-gray-900">
      <img class="h-32" src="../images/Logo_1.jpeg" alt="AIEYS Logo" onerror="this.style.display='none'"/>
    </a>
    <p class="text-sm text-gray-500 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">
      &copy; 2026 &mdash; <a href="https://aieys.com/" class="text-gray-600 ml-1" rel="noopener noreferrer" target="_blank">AI-EYS</a>
    </p>
  </div>
</footer>
<script>
const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
if(menuBtn&&navLinks){menuBtn.addEventListener('click',()=>{const e=menuBtn.getAttribute('aria-expanded')==='true';menuBtn.setAttribute('aria-expanded',String(!e));navLinks.classList.toggle('open');})}
</script>
</body>
</html>`;
}

async function run() {
    let successCount = 0;
    console.log(`Starting scrape of ${PEOPLE.length} people using exact curl...`);
    for (let p of PEOPLE) {
        // Find filename based on href
        const hrefFilenameMatch = p.href.match(/\/([^/]+)$/);
        if (!hrefFilenameMatch) continue;
        const filename = hrefFilenameMatch[1];

        console.log(`Fetching ${filename} for ${p.name}...`);
        try {
            let encodedFile = encodeURI(filename);
            if (filename === 'Dr.VüqarAbdullayev.html') encodedFile = 'Dr.V%C3%BCqarAbdullayev.html';
            const html = execSync(`curl.exe -s https://aieys.com/people/${encodedFile}`).toString();

            let parsed = { cred: p.group, emails: [], skype: '', bio: '', links: [], customButtons: [], customButtonsBottom: [] };

            if (html && html.trim().length > 0) {
                const results = parseHTMLData(html, p.name);
                if (results) parsed = { ...parsed, ...results };
            }
            if (!parsed.bio) {
                parsed.bio = `<p class="bio-text" style="text-align:justify; margin-bottom:1rem; line-height:1.85;">${p.name} is a dedicated ${p.role} at AI-Explain You Science (AIEYS), collaborating on research, engineering projects, and innovation tasks to turn complex science into accessible knowledge.</p>`;
            }

            const fullPerson = { ...p, ...parsed };
            const outputPath = path.join(profileDir, decodeURI(filename));
            fs.writeFileSync(outputPath, generateProfileHTML(fullPerson), 'utf8');
            successCount++;
        } catch (e) {
            console.error(`Error for ${p.name}:`, e.message);
        }
    }
    console.log(`Successfully generated ${successCount} profile pages.`);
}

run();
