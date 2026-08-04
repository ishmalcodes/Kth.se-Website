const fs = require('fs');

const html = fs.readFileSync('d:\\Kth.se website\\asrin_raw.html', 'utf8');

function parseProfile(html) {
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

    // 1. Extract credentials (inside strong tags inside text-center)
    const credMatch = html.match(/<strong>(.*?)<\/strong>/i);
    if (credMatch) {
        result.cred = credMatch[1].trim();
    }

    // 2. Extract role (h1 tag)
    const roleMatch = html.match(/<h1 class="[^"]*text-2[xX]l[^"]*">([\s\S]*?)<\/h1>/i);
    if (roleMatch) {
        result.role = roleMatch[1].trim();
    } else {
        // try any h1
        const roleMatchH1 = html.match(/<h1>([\s\S]*?)<\/h1>/i);
        if (roleMatchH1) result.role = roleMatchH1[1].trim();
    }

    // 3. Extract emails (search for mailto: or lines with Gmail/University-email)
    const emailRegex = /href="mailto:([^"]+)"|([a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6})/g;
    let match;
    const emailsFound = new Set();
    while ((match = emailRegex.exec(html)) !== null) {
        const email = match[1] || match[2];
        if (email) emailsFound.add(email.trim());
    }
    result.emails = Array.from(emailsFound);

    // 4. Extract Skype-ID
    const skypeMatch = html.match(/Skype-ID:\s*(?:<[^>]+>)*\s*([a-zA-Z0-9._-]+)/i);
    if (skypeMatch) {
        result.skype = skypeMatch[1].trim();
    }

    // 5. Extract Biography
    const bioHeaderIndex = html.search(/Biography:?/i);
    if (bioHeaderIndex !== -1) {
        const preBio = html.substring(bioHeaderIndex);
        // biography text is in the next <p> tag
        const bioMatch = preBio.match(/<p class="[^"]*text-justify[^"]*">([\s\S]*?)<\/p>/i) || preBio.match(/<p>([\s\S]*?)<\/p>/i);
        if (bioMatch) {
            result.bio = bioMatch[1].replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' ');
        }
    }

    // 6. Extract links (e.g. Researchgate, Google Scholar, Scopus, ORCID, LinkedIn)
    const linkRegex = /<a\s+href="([^"]+)"[^>]*>([^<]+)<\/a>/gi;
    let linkMatch;
    while ((linkMatch = linkRegex.exec(html)) !== null) {
        const url = linkMatch[1];
        const text = linkMatch[2].trim();
        // Exclude mailto, skype, '#' links or menu links
        if (!url.startsWith('mailto:') && !url.startsWith('skype:') && url !== '#' && !text.includes('Book Corner') && !text.includes('Recommendation Letter') && !url.includes('index.html') && !url.includes('people.html')) {
            result.links.push({ text, url });
        }
        // Extract custom buttons
        if (text.includes('Book Corner')) {
            result.customButtons.push({ text, url });
        }
        if (text.includes('Recommendation Letter')) {
            result.customButtonsBottom.push({ text, url });
        }
    }

    return result;
}

console.log(JSON.stringify(parseProfile(html), null, 2));
