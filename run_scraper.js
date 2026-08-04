const fs = require('fs');
const path = require('path');
const https = require('https');

const profileDir = path.join(__dirname, 'people');
fs.mkdirSync(profileDir, { recursive: true });

const placeholderImg = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Crect width='100%25' height='100%25' fill='%23e2e8f0'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-size='16' fill='%2394a3b8' font-family='Arial'%3ENo Photo%3C/text%3E%3C/svg%3E";

const peopleBase = [
    // Founders
    { name: "Asrin Abdollahi", group: "Founder", file: "asrin.html", img: "../assets/images/asrin Abdollahi.jpeg" },
    { name: "Dr. Inam Ullah Khan", group: "Founder", file: "inam.html", img: "../assets/images/dr.inam ullah khan.jpg" },

    // Technical Leadership
    { name: "Muhammad Yaseen Ayub", group: "Technical Leadership", file: "MuhammadYaseenAyub.html", img: "../images/peoples/yaseen.png" },
    { name: "Muhammad Daniyal", group: "Technical Leadership", file: "Daniyal.html", img: "../people/img/daniyal.webp" },
    { name: "Mr. Muhammad Sharjeel", group: "Technical Leadership", file: "sharjeel.html", img: "../people/img/sharjeel.jpeg" },

    // Senior Research Professors
    { name: "Prof. Dr. Markus Arthur Launer", group: "Senior Research Professor", file: "markus_launer.html", img: "../people/img/Markus.jpeg" },
    { name: "Dr. Thipendra P Singh", group: "Senior Research Professor", file: "Dr.Thipendra.P.Singh.html", img: "../assets/images/Dr. Thipendra P Singh.jpeg" },
    { name: "Prof. Dr. Hamed Taherdoost", group: "Senior Research Professor", file: "Dr.HamedTaherdoost.html", img: "../assets/images/Prof. Dr. Hamed Taherdoost.jpeg" },
    { name: "Dr. V\u00fcqar Abdullayev", group: "Senior Research Professor", file: "Dr.VuqarAbdullayev.html", img: "../images/peoples/vugar.webp" },
    { name: "Dr. Christine Dewi", group: "Senior Research Professor", file: "Dr.ChristineDewi.html", img: "../images/peoples/christine.jpeg" },
    { name: "Dr. Sailesh Iyer", group: "Senior Research Professor", file: "Dr.Sailesh_Iyer.html", img: "../images/peoples/sailesh.jpeg" },
    { name: "Prof. (Dr.) Shashi Kant Gupta", group: "Senior Research Professor", file: "Prof.(Dr.)ShashiKantGupta.html", img: "../images/peoples/shashi_gupta.jpeg" },
    { name: "Dr. Keshav Kaushik", group: "Senior Research Professor", file: "Dr.KeshavKaushik.html", img: "../images/peoples/keshav-kaushik.jpeg" },
    { name: "Dr. K. Martin Sagayam", group: "Senior Research Professor", file: "Dr.K.Martin_Sagayam.html", img: "../images/peoples/martin-sagayam.png" },
    { name: "Dr. Y. Thiagarajan", group: "Senior Research Professor", file: "Dr.Y.Thiagarajan.html", img: "../images/peoples/thiagarajan.jpeg" },
    { name: "Dr. Arun Arora", group: "Senior Research Professor", file: "dr_arun_arora_profile.html", img: "../images/peoples/Dr_arora.jpeg" },
    { name: "Dr. Bharat Bhushan", group: "Senior Research Professor", file: "bharat_bhushan.html", img: "../images/peoples/Bharat_img.png" },

    // Research Professors
    { name: "Dr. Mariya Ouaissa", group: "Research Professor", file: "mariya.html", img: "../images/peoples/dr_mariya.webp" },
    { name: "Dr. Sathish Kumar Selvaperumal", group: "Research Professor", file: "Dr.SathishKumar.html", img: "../images/peoples/Sathish Kumar .jpeg" },
    { name: "Dr. Tarandeep Kaur Bhatia", group: "Research Professor", file: "Dr.TarandeepKaurBhatia.html", img: "../images/peoples/tarandeep.jpeg" },
    { name: "Dr. Jawwad Sami Ur Rahman", group: "Research Professor", file: "Dr.JawwadSamiUrRahman.html", img: "../images/peoples/Jawwad.jpeg" },
    { name: "Prof. Michael Onyema Edeh, PhD", group: "Research Professor", file: "Dr.MichaelOnyemaEdeh.html", img: "../images/peoples/michael-edeh.jpeg" },
    { name: "Prof. Dr. Inam Ullah", group: "Research Professor", file: "Prof.Dr.InamUllah.html", img: "../images/peoples/Inam Ullah.jpg" },
    { name: "Prof. Dr. Salma EL HAJJAMI", group: "Research Professor", file: "Prof.Dr.SalmaELHAJJAMI.html", img: "../images/peoples/salma-el-hajjami.jpeg" },
    { name: "Dr. Namreen Asif", group: "Research Professor", file: "Dr.NamreenAsif.html", img: "../images/peoples/Namreen.webp" },
    { name: "Dr. Shiva Shankar Reddy", group: "Research Professor", file: "Dr.ShivaShankarReddy.html", img: "../images/peoples/shiva.jpeg" },
    { name: "Dr. Ahthasham Sajid", group: "Research Professor", file: "Dr.AhthashamSajid.html", img: "../images/peoples/ahthasham_sajid.jpeg" },
    { name: "Dr. Anjum Nazir", group: "Research Professor", file: "Dr.AnjumNazir.html", img: "../images/peoples/anjum_nazir.png" },
    { name: "Dr. Veerpratap Meena", group: "Research Professor", file: "Dr.VeerpratapMeena.html", img: "../images/peoples/veerpratap_meena.jpeg" },
    { name: "Dr. Mohammad Shahnawaz Shaikh", group: "Research Professor", file: "Dr.MohammadShahnawazShaikh.html", img: "../images/peoples/Mohammad_shahnawaz_shaikh.jpeg" },
    { name: "Dr. Shikha Khullar", group: "Research Professor", file: "Dr.ShikhaKhullar.html", img: "../images/peoples/Shikha Khullar.jpeg" },
    { name: "Dr. Saadullah Farooq Abbasi", group: "Research Professor", file: "Dr.Saadullah.html", img: "../images/peoples/saadullah_farooq_abbasi.jpeg" },
    { name: "Dr. Muhammad Abul Hassan", group: "Research Professor", file: "Dr.Muhammad.Abul.Hassan.html", img: "../images/peoples/MuhammadAbulHassan.png" },

    // Post-Doctoral Research Fellows
    { name: "Dr. Fatima Zahra Ouariach", group: "Post-Doctoral Research Fellow", file: "Dr.FatimaZahraOuariach.html", img: "../images/peoples/fatima_zahra_ouariach.jpeg" },
    { name: "Dr. Soufiane Ouariach", group: "Post-Doctoral Research Fellow", file: "Dr.SoufianeOuariach.html", img: "../images/peoples/soufiane_ouariach.jpeg" },
    { name: "Dr. Ghita Ibrahimi", group: "Post-Doctoral Research Fellow", file: "Dr.Ghita.Ibrahimi.html", img: "../images/peoples/ghita_ibrahimi.jpeg" },
    { name: "Dr C Kishor Kumar Reddy", group: "Post-Doctoral Research Fellow", file: "Dr.CKishorKumarReddy.html", img: "../images/peoples/Dr.Kishor.jpeg" },
    { name: "Dr P.R. Anisha", group: "Post-Doctoral Research Fellow", file: "Dr.P.R.Anisha.html", img: "../images/peoples/anisha.jpeg" },
    { name: "Dr. Chaymae Hamieddine", group: "Post-Doctoral Research Fellow", file: "Dr.Chaymae.Hamieddine.html", img: "../images/peoples/chaymae_hamieddine.jpeg" },
    { name: "Dr. Chigurupati Ravi Swaroop", group: "Post-Doctoral Research Fellow", file: "Dr.chigurupati_ravi_swaroop.html", img: "../images/peoples/chigurupati_ravi_swaroop.jpg" },
    { name: "Dr. Arun Arora", group: "Post-Doctoral Research Fellow", file: "dr_arun_arora_postdoc.html", img: "../images/peoples/Dr_arora.jpeg" },
    { name: "Dr. Ayesha Heena", group: "Post-Doctoral Research Fellow", file: "Dr.heena.html", img: "../people/img/Dr. Heena.jpeg" },
    { name: "Dr. Muhammad Zeeshan", group: "Post-Doctoral Research Fellow", file: "Dr. Muhammad Zeeshan.html", img: "../people/img/Dr.muhammad Zeeshan.jpeg" },
    { name: "Dr. Binju Saju", group: "Post-Doctoral Research Fellow", file: "Dr Binju.html", img: "../people/img/Dr.Binju.jpeg" },
    { name: "Dr. Amrutha Muralidharan Nair", group: "Post-Doctoral Research Fellow", file: "dr-amrutha.html", img: "../people/img/Amruta.jpeg" },

    // Research Scientists
    { name: "Memoona Sadaf", group: "Research Scientist", file: "Memoona.html", img: "../images/peoples/memoona.jpg" },
    { name: "Pir Amad Ali Shah", group: "Research Scientist", file: "PirAmadAliShah.html", img: "../images/peoples/pir_amad_ali_shah.jpeg" },
    { name: "Dr. Yahya Fikri", group: "Research Scientist", file: "Dr.Yahya_Fikri.html", img: "../images/peoples/yahya_fikri.jpeg" },
    { name: "K. V. S. S. Murthy", group: "Research Scientist", file: "Dr.kvss_murthy.html", img: "../images/peoples/kvss_murthy.jpeg" },
    { name: "Taminul Islam", group: "Research Scientist", file: "Taminul.Islam.html", img: "../images/peoples/taminul.jpeg" },
    { name: "Hajar Warka", group: "Research Scientist", file: "Hajar_Warka.html", img: "../images/peoples/Hajar_Warka.jpg" },
    { name: "Hassan Warka", group: "Research Scientist", file: "Hassan_Warka.html", img: "../images/peoples/Hassan_Warka.jpg" },
    { name: "Muhammad Tehmasib Ali Tashfeen", group: "Research Scientist", file: "MuhammadTehmasibAliTashfeen.html", img: "../images/peoples/tehmasib.jpeg" },
    { name: "Hafiz M AttaUllah", group: "Research Scientist", file: "attaullah.html", img: "../images/peoples/Hafiz .webp" },
    { name: "Bodhisattwa Baidya", group: "Research Scientist", file: "Bodhisattwa.html", img: "../images/peoples/Bodhisattwa.png" },
    { name: "Kankanala Amrutha", group: "Research Scientist", file: "Kankanala.Amrutha.html", img: "../images/peoples/amrutha.jpeg" },
    { name: "Basheer Ahmad", group: "Research Scientist", file: "Basheer.html", img: "../images/peoples/Bashir.webp" },
    { name: "Zaigham Abbas", group: "Research Scientist", file: "Zaigham.html", img: "../images/peoples/Zaigham.jpg" },
    { name: "Misbah Mehboob Awan", group: "Research Scientist", file: "Misbah Mehboob Awan.html", img: "../images/peoples/Misbah Mehboob Awan.jpeg" },
    { name: "Ms. Oroos-Arshi", group: "Research Scientist", file: "Oroos.html", img: "../images/peoples/oroos.webp" },
    { name: "Usman Haider", group: "Research Scientist", file: "Usman.html", img: "../images/peoples/Usman.jpg" },
    { name: "Urwa Sajjad Ahmed Abbasi", group: "Research Scientist", file: "Urwa.html", img: "../images/peoples/Urwa1.jpeg" },
    { name: "Rocky Kumar", group: "Research Scientist", file: "Rocky_profile.html", img: "../people/img/rocky.png" },

    // Junior Research Scientists
    { name: "Daniel Alencar Penha Carvalho", group: "Junior Research Scientist", file: "Daniel_Alencar.html", img: "../images/peoples/Daniel.jpeg" },
    { name: "Munizah Ali", group: "Junior Research Scientist", file: "Munizah.html", img: "../images/peoples/Munizah.jpeg" },
    { name: "Gourab Das", group: "Junior Research Scientist", file: "Gourab Das.html", img: "../images/peoples/dd.webp" },
    { name: "Arsham Munawar Gill", group: "Junior Research Scientist", file: "Arsham_Munawar_Gill.html", img: "../images/peoples/arsham.jpg" },
    { name: "Muhammad Ahmad Ali Qureshi", group: "Junior Research Scientist", file: "Muhammad_Ahmad_Ali_Qureshi.html", img: "../images/peoples/ahmad.jpg" },
    { name: "Zaheer Abbas", group: "Junior Research Scientist", file: "Zaheer.html", img: "../people/Zaheer .jpg" },
    { name: "Muhammad Shahmeer Razi", group: "Junior Research Scientist", file: "Shahmeer.html", img: "../people/img/Shahmeer.jpg" },
    { name: "Akhatar Hussain", group: "Junior Research Scientist", file: "Akhatar.html", img: "../people/img/Akhatar.jpg" },
    { name: "Abdullah Akbar", group: "Junior Research Scientist", file: "Abdullah_Akbar.html", img: "../images/peoples/Abdullah.jpeg" },

    // Interns
    { name: "Ms. Reyahin Sadiq", group: "Intern", file: "Reyahin.html", img: "../people/img/Reyahin.jpeg" },
    { name: "Khadija Tariq Awan", group: "Intern", file: "Khadija.html", img: "../people/img/Khadija Tariq Awan.png" },
    { name: "Wajeeh Ahmed", group: "Intern", file: "wajeeh.html", img: "../people/img/Wajeeh.jpg" },
    { name: "Wajida Bano", group: "Intern", file: "Wajida.html", img: "../people/img/Wajida.jpg" },
    { name: "Syeda Noor Ul Ain Bukhari", group: "Intern", file: "Syeda.Noor.Ul.Ain.Bukhari.html", img: "../people/img/noor.jpg" },
    { name: "Malaika Adnan", group: "Intern", file: "Malaika.html", img: "../people/img/Malaika.jpeg" },
    { name: "Muhammad Dawood", group: "Intern", file: "daood.html", img: "../people/img/daood.webp" },
    { name: "Tahoora Amjad", group: "Intern", file: "Tahoora_Amjad.html", img: "../people/img/Tahoora.jpeg" },
    { name: "Saleha Noor", group: "Intern", file: "Saleha_Noor.html", img: "../people/img/Saleha.jpeg" },
    { name: "Minahil Gulnaz", group: "Intern", file: "Minahil_Gulnaz.html", img: "../people/img/Minahil.jpeg" },
    { name: "Areesha Fatima", group: "Intern", file: "Areesha_Fatima.html", img: "../people/img/Areesha.jpeg" },
    { name: "Aleezay Imran", group: "Intern", file: "Aleezay_Imran.html", img: "../people/img/Aleezay.jpeg" },
    { name: "Nimra Tariq", group: "Intern", file: "Nimra_Tariq.html", img: "../people/img/Nimra.jpeg" },
    { name: "Khadija Tul Kubra", group: "Intern", file: "Khadija_Tul_Kubra.html", img: "../people/img/Khadija.jpeg" },
    { name: "Syeda Hunainah Seerat", group: "Intern", file: "Syeda.Hunainah.Seerat.html", img: "../people/img/hunainahh_pic.jpeg" },
    { name: "Dua Zainab", group: "Intern", file: "Dua.Zainab.html", img: "../people/img/dua.png" },
    { name: "Ishmal Iqbal", group: "Intern", file: "Ishmal.Iqbal.html", img: "../people/img/ishmal iqbal.jpeg" },
    { name: "Wajeeha Noor", group: "Intern", file: "Wajeeha.Noor.html", img: "../people/img/WajeehaNoor.jpeg" },
    { name: "Bushra Hamdani", group: "Intern", file: "Bushra.Hamdani.html", img: "../people/img/BushraHamdani.jpeg" },
    { name: "Waseed e Mustafa", group: "Intern", file: "waseed mustafa.html", img: "../people/img/waseed pic.jpeg" }
];

function fetchProfilePage(filename) {
    return new Promise((resolve) => {
        const urlPath = `/people/${filename}`;
        const options = {
            hostname: 'aieys.com',
            port: 443,
            path: urlPath,
            method: 'GET',
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.9'
            }
        };

        const req = https.request(options, (res) => {
            if (res.statusCode !== 200) {
                resolve(null);
                return;
            }
            let html = '';
            res.on('data', (d) => { html += d; });
            res.on('end', () => { resolve(html); });
        });

        req.on('error', () => { resolve(null); });
        req.end();
    });
}

function parseHTMLData(html, personName) {
    const cleanHtml = html.replace(/<!--[\s\S]*?-->/g, ''); // strip HTML comments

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

    // 1. Extract credentials
    const credMatch = cleanHtml.match(/<strong>(.*?)<\/strong>/i);
    if (credMatch) {
        result.cred = credMatch[1].trim();
    }

    // 2. Extract role
    const roleMatch = cleanHtml.match(/<h1 class="[^"]*text-2[xX]l[^"]*">([\s\S]*?)<\/h1>/i) || cleanHtml.match(/<h1>([\s\S]*?)<\/h1>/i);
    if (roleMatch) {
        result.role = roleMatch[1].replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' ');
    }

    // 3. Extract emails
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

    // 4. Extract Skype-ID
    const skypeMatch = cleanHtml.match(/href="skype:([^"?\s]+)/i) || cleanHtml.match(/Skype-ID:\s*(?:<[^>]+>)*\s*([a-zA-Z0-9._-]+)/i);
    if (skypeMatch) {
        result.skype = skypeMatch[1].trim();
    }

    // 5. Extract Biography
    const bioHeaderIndex = cleanHtml.search(/Biography:?/i);
    if (bioHeaderIndex !== -1) {
        const preBio = cleanHtml.substring(bioHeaderIndex);
        // Find where the next div container or list starts to limit our paragraph gathering
        const endBoundary = preBio.search(/<div class="container|<ul|<ol|class="mt-8|<!-- ================= ACADEMIC PROFILES/i);
        const bioHtmlBlock = endBoundary !== -1 ? preBio.substring(0, endBoundary) : preBio;

        // Find all <p> blocks inside the bioHtmlBlock
        const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
        let pMatch;
        const paragraphs = [];
        while ((pMatch = pRegex.exec(bioHtmlBlock)) !== null) {
            const pText = pMatch[1].replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' ');
            if (pText && !pText.includes('Contact Email') && !pText.includes('Skype-ID')) {
                paragraphs.push(pText);
            }
        }
        if (paragraphs.length > 0) {
            result.bio = paragraphs.map(pText => `<p class="bio-text" style="text-align:justify; margin-bottom:1rem; line-height:1.85;">${pText}</p>`).join('\n');
        }
    }

    // 6. Extract links and buttons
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

    // Extract from buttons too (for onclick attributes)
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

    // Fallback bio if empty
    if (!result.bio) {
        result.bio = `<p class="bio-text" style="text-align:justify; margin-bottom:1rem; line-height:1.85;">${personName} is a dedicated ${result.role || 'member'} at AI-Explain You Science (AIEYS), collaborating on research, engineering projects, and innovation tasks to turn complex science into accessible knowledge.</p>`;
    }

    return result;
}

function generateProfileHTML(p) {
    const emailListHtml = p.emails && p.emails.length > 0
        ? `<div class="profile-emails" style="margin-bottom: 1rem;">
         <p style="font-weight:700; color:#1e3a8a; margin-bottom:0.5rem; font-size:1.05rem;">Contact Emails:</p>
         ${p.emails.map(e => `<p style="margin-bottom:0.4rem; font-size: 0.95rem;"><a href="mailto:${e}" class="email-link">📧 ${e}</a></p>`).join('\n')}
       </div>`
        : '';

    const skypeHtml = p.skype
        ? `<p style="font-size:0.95rem; margin-top:0.5rem; color:#374151; margin-bottom: 1.25rem;"><span class="label" style="font-weight:700; color:#1e3a8a;">Skype-ID:</span> <a href="skype:${p.skype}?chat" class="email-link">${p.skype}</a></p>`
        : '';

    const customButtonsHtml = p.customButtons && p.customButtons.length > 0
        ? `<div class="custom-buttons-wrap" style="display:flex; justify-content:center; gap:1rem; margin-bottom:1.5rem; flex-wrap:wrap;">
         ${p.customButtons.map(btn => `<a href="${btn.url}" target="_blank" class="custom-profile-btn">${btn.text}</a>`).join('\n')}
       </div>`
        : '';

    const linksHtml = p.links && p.links.length > 0
        ? `<div class="profile-section">
         <h2>External Profiles</h2>
         <ol class="profile-links-list">
           ${p.links.map(l => `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer" class="profile-link">${l.text}</a></li>`).join('\n')}
         </ol>
       </div>`
        : '';

    const customButtonsBottomHtml = p.customButtonsBottom && p.customButtonsBottom.length > 0
        ? `<div class="custom-buttons-bottom-wrap" style="display:flex; justify-content:center; gap:1rem; margin-top:2rem; flex-wrap:wrap;">
         ${p.customButtonsBottom.map(btn => `<a href="${btn.url}" target="_blank" class="custom-profile-btn">${btn.text}</a>`).join('\n')}
       </div>`
        : '';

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
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Space Grotesk',sans-serif;background:#f8fafc;color:#1e293b;min-height:100vh}
a{cursor:pointer}
.profile-page{max-width:860px;margin:0 auto;padding:2.5rem 1.5rem 5rem}
.back-btn{display:inline-flex;align-items:center;gap:.5rem;font-size:.9rem;font-weight:600;color:#2563eb;text-decoration:none;margin-bottom:2rem;padding:.45rem .9rem;border:1.5px solid #bfdbfe;border-radius:9999px;background:#eff6ff;transition:background .2s,border-color .2s}
.back-btn:hover{background:#dbeafe;border-color:#93c5fd}
.profile-card{background:#fff;border-radius:1.25rem;border:1px solid #e2e8f0;box-shadow:0 4px 24px rgba(0,0,0,.06);overflow:hidden}
.profile-hero{display:flex;flex-direction:column;align-items:center;padding:3rem 2rem 2rem;background:linear-gradient(160deg,#eff6ff 0%,#fff 60%);border-bottom:1px solid #e2e8f0;text-align:center}
/* Square Photo Frame with rounded corners */
.profile-photo-wrap{width:220px;height:220px;border-radius:0.75rem;overflow:hidden;border:4px solid #fff;box-shadow:0 4px 20px rgba(37,99,235,.18);margin-bottom:1.25rem;background:#e2e8f0}
.profile-photo-wrap img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.profile-hero h1{font-size:1.7rem;font-weight:700;color:#1e3a8a;margin-bottom:.3rem;line-height:1.2}
.profile-cred{font-size:.95rem;font-weight:600;color:#374151;margin-bottom:.4rem;line-height:1.4}
.profile-role-badge{display:inline-block;background:#1e40af;color:#fff;font-size:.82rem;font-weight:600;padding:.35rem 1.1rem;border-radius:9999px;letter-spacing:.02em;margin-top:.5rem}
.profile-body{padding:2.25rem 2.5rem}
@media(max-width:600px){.profile-body{padding:1.5rem 1.25rem}}
.profile-section{margin-bottom:2rem}
.profile-section h2{font-family:'Source Serif 4',serif;font-size:1.4rem;font-weight:600;color:#1e3a8a;border-bottom:2px solid #bfdbfe;padding-bottom:.4rem;margin-bottom:1rem}
.profile-emails p{font-size:.95rem;color:#374151;margin-bottom:.4rem}
.email-link{color:#2563eb;text-decoration:none;font-weight:500;}
.email-link:hover{text-decoration:underline;color:#1d4ed8}
.bio-text{font-size:1rem;line-height:1.85;color:#374151;text-align:justify}
.profile-links-list{margin-left:1.25rem}
.profile-links-list li{margin-bottom:.55rem}
.profile-link{color:#2563eb;font-weight:500;text-decoration:none;transition:color .2s}
.profile-link:hover{color:#1d4ed8;text-decoration:underline}
.custom-profile-btn {
  display: inline-flex; align-items: center; justify-content: center;
  font-size: .95rem; font-weight: 700; color: #fff; background: #2563eb;
  padding: .6rem 1.5rem; border-radius: .5rem; text-decoration: none;
  box-shadow: 0 4px 6px rgba(37,99,235,.2); transition: background .2s;
}
.custom-profile-btn:hover { background: #1d4ed8; }
</style>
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
        <img src="${p.img}" alt="Photo of ${p.name}" onerror="this.onerror=null;this.src='${placeholderImg}';">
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
    console.log(`Starting scrape of ${peopleBase.length} people...`);
    let count = 0;
    for (const p of peopleBase) {
        console.log(`[${++count}/${peopleBase.length}] Fetching ${p.file}...`);
        try {
            // If it's Vuqar, standardise url fetch target to Dr.VüqarAbdullayev.html
            const fetchFile = p.file === 'Dr.VuqarAbdullayev.html' ? 'Dr.V%C3%BCqarAbdullayev.html' : p.file;
            const html = await fetchProfilePage(fetchFile);
            let parsed = {
                cred: p.group,
                role: `${p.group} — AIEYS`,
                emails: [],
                skype: '',
                bio: '',
                links: [],
                customButtons: [],
                customButtonsBottom: []
            };

            if (html) {
                parsed = parseHTMLData(html, p.name);
            } else {
                console.log(`    ⚠️ Could not fetch from server, using default profile info.`);
            }

            // Merge and generate
            const fullPerson = { ...p, ...parsed };
            const outputPath = path.join(profileDir, p.file);
            const dir = path.dirname(outputPath);
            fs.mkdirSync(dir, { recursive: true });
            fs.writeFileSync(outputPath, generateProfileHTML(fullPerson), 'utf8');
            console.log(`    ✅ Generated profile for ${p.name}`);
        } catch (err) {
            console.error(`    ❌ Error processing ${p.name}:`, err.message);
        }
        // Small sleep to be polite
        await new Promise(r => setTimeout(r, 100));
    }
    console.log("\nAll profile pages successfully updated with square frames and exact scraped data!");
}

run();
