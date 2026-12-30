const fs = require('fs');
const path = require('path');

const profileDir = path.join(__dirname, 'people');
fs.mkdirSync(profileDir, { recursive: true });

const people = [
    // Founders
    { name: "Asrin Abdollahi", cred: "Researcher/Msc in Electrical Engineering/Bsc in Electrical Engineering", role: "Founder \u2014 AI Explain You Science (AIEYS)", group: "Founder", file: "asrin.html", img: "../assets/images/asrin Abdollahi.jpeg", email: "asrin.abdollahi2961@gmail.com", uniEmail: "asrin.abdollahi@uok.ac.ir", bio: "Asrin Abdollahi is an industrial Ph.D. student at M\u00e4lardalen University. Working as a researcher at the RISE Cybersecurity Unit, Research Institute of Sweden. With expertise in identifying and mitigating vulnerabilities in Internet of Things (IoT) within embedded systems. Her academic journey began with a focus on IoT and security, particularly in Intrusion Detection Systems (IDS), and now she is concentrating on RISC-V, which offers significant benefits for IoT applications. Her objective is to develop both hardware and software security solutions, including trusted execution environments (TEEs) and trusted platform modules (TPMs), tailored for low-power RISC-V IoT devices.", links: [{ text: "Researchgate Profile", url: "https://www.researchgate.net/profile/Asrin-Abdollahi" }, { text: "Google Scholar Profile", url: "https://scholar.google.com/citations?user=AsrinAbdollahi" }] },
    { name: "Dr. Inam Ullah Khan", cred: "PhD \u2014 Senior Member IEEE", role: "Founder \u2014 AIEYS (Senior Member IEEE, Advisor Cisco Community Pakistan)", group: "Founder", file: "inam.html", img: "../assets/images/dr.inam ullah khan.jpg", email: "", uniEmail: "", bio: "Dr. Inam Ullah Khan is a co-founder of AI-Explain You Science (AIEYS). He is a Senior Member of IEEE and serves as an Advisor to the Cisco Community in Pakistan. With extensive experience in networking, cybersecurity, and AI research, he has contributed significantly to advancing technology education and research in the region.", links: [] },

    // Technical Leadership
    { name: "Muhammad Yaseen Ayub", cred: "Chief Innovation Officer", role: "Chief Innovation Officer \u2014 AIEYS", group: "Technical Leadership", file: "MuhammadYaseenAyub.html", img: "../assets/images/yaseen.png", email: "", uniEmail: "", bio: "Muhammad Yaseen Ayub serves as the Chief Innovation Officer at AI-Explain You Science (AIEYS). He leads innovation initiatives and drives the strategic direction of technology development within the organization.", links: [] },
    { name: "Muhammad Daniyal", cred: "Core Development Team", role: "Core Development Team \u2014 AIEYS", group: "Technical Leadership", file: "Daniyal.html", img: "../assets/images/daniyal.webp", email: "", uniEmail: "", bio: "Muhammad Daniyal is a key member of the Core Development Team at AI-Explain You Science (AIEYS), contributing to the technical backbone of the platform.", links: [] },
    { name: "Mr. Muhammad Sharjeel", cred: "Core Development Team", role: "Core Development Team \u2014 AIEYS", group: "Technical Leadership", file: "sharjeel.html", img: "../assets/images/sharjeel.jpeg", email: "", uniEmail: "", bio: "Mr. Muhammad Sharjeel is part of the Core Development Team at AI-Explain You Science (AIEYS), working on the technical infrastructure of the platform.", links: [] },

    // Senior Research Professors
    { name: "Prof. Dr. Markus Arthur Launer", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "markus_launer.html", img: "../assets/images/Markus.jpeg", email: "", uniEmail: "", bio: "Prof. Dr. Markus Arthur Launer is a Senior Research Professor at AI-Explain You Science (AIEYS). His research focuses on advanced topics in artificial intelligence and machine learning, contributing to cutting-edge scientific advancements.", links: [] },
    { name: "Dr. Thipendra P Singh", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "Dr.Thipendra.P.Singh.html", img: "../assets/images/Dr. Thipendra P Singh.jpeg", email: "", uniEmail: "", bio: "Dr. Thipendra P Singh is a Senior Research Professor at AI-Explain You Science (AIEYS) with expertise in advanced computing and technology systems.", links: [] },
    { name: "Prof. Dr. Hamed Taherdoost", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "Dr.HamedTaherdoost.html", img: "../assets/images/Prof. Dr. Hamed Taherdoost.jpeg", email: "", uniEmail: "", bio: "Prof. Dr. Hamed Taherdoost is a Senior Research Professor at AI-Explain You Science (AIEYS), specializing in technology management, information security, and research methodology.", links: [] },
    { name: "Dr. V\u00fcqar Abdullayev", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "Dr.VuqarAbdullayev.html", img: "../images/peoples/vugar.webp", email: "", uniEmail: "", bio: "Dr. V\u00fcqar Abdullayev is a Senior Research Professor at AI-Explain You Science (AIEYS), contributing to research in computer science and AI technologies.", links: [] },
    { name: "Dr. Christine Dewi", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "Dr.ChristineDewi.html", img: "../assets/images/christine.jpeg", email: "", uniEmail: "", bio: "Dr. Christine Dewi is a Senior Research Professor at AI-Explain You Science (AIEYS) with interests in machine learning, computer vision, and AI applications.", links: [] },
    { name: "Dr. Sailesh Iyer", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "Dr.Sailesh_Iyer.html", img: "../assets/images/sailesh.jpeg", email: "", uniEmail: "", bio: "Dr. Sailesh Iyer is a Senior Research Professor at AI-Explain You Science (AIEYS), with expertise in data science and emerging technologies.", links: [] },
    { name: "Prof. (Dr.) Shashi Kant Gupta", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "Prof.(Dr.)ShashiKantGupta.html", img: "../assets/images/shashi_gupta.jpeg", email: "", uniEmail: "", bio: "Prof. (Dr.) Shashi Kant Gupta is a Senior Research Professor at AI-Explain You Science (AIEYS), specializing in artificial intelligence, neural networks, and intelligent systems.", links: [] },
    { name: "Dr. Keshav Kaushik", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "Dr.KeshavKaushik.html", img: "../assets/images/keshav-kaushik.jpeg", email: "", uniEmail: "", bio: "Dr. Keshav Kaushik is a Senior Research Professor at AI-Explain You Science (AIEYS), known for his research in cybersecurity, ethical hacking, and information security.", links: [] },
    { name: "Dr. K. Martin Sagayam", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "Dr.K.Martin_Sagayam.html", img: "../assets/images/martin-sagayam.png", email: "", uniEmail: "", bio: "Dr. K. Martin Sagayam is a Senior Research Professor at AI-Explain You Science (AIEYS) with expertise in signal processing, AI, and biomedical engineering.", links: [] },
    { name: "Dr. Y. Thiagarajan", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "Dr.Y.Thiagarajan.html", img: "../assets/images/thiagarajan.jpeg", email: "", uniEmail: "", bio: "Dr. Y. Thiagarajan is a Senior Research Professor at AI-Explain You Science (AIEYS). His research areas span artificial intelligence, machine learning, and advanced computing systems.", links: [] },
    { name: "Dr. Arun Arora", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "dr_arun_arora_profile.html", img: "../assets/images/Dr_arora.jpeg", email: "", uniEmail: "", bio: "Dr. Arun Arora is a Senior Research Professor at AI-Explain You Science (AIEYS) with a strong background in AI research, machine learning, and advanced computing.", links: [] },
    { name: "Dr. Bharat Bhushan", cred: "PhD, Senior Research Professor", role: "Senior Research Professor \u2014 AIEYS", group: "Senior Research Professor", file: "bharat_bhushan.html", img: "../assets/images/Bharat_img.png", email: "", uniEmail: "", bio: "Dr. Bharat Bhushan is a Senior Research Professor at AI-Explain You Science (AIEYS), with expertise in blockchain technology, IoT security, and AI research.", links: [] },

    // Research Professors
    { name: "Dr. Mariya Ouaissa", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "mariya.html", img: "../assets/images/dr_mariya.webp", email: "", uniEmail: "", bio: "Dr. Mariya Ouaissa is a Research Professor at AI-Explain You Science (AIEYS) specializing in IoT, 5G networks, and cybersecurity.", links: [] },
    { name: "Dr. Sathish Kumar Selvaperumal", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.SathishKumar.html", img: "../assets/images/Sathish Kumar.jpeg", email: "", uniEmail: "", bio: "Dr. Sathish Kumar Selvaperumal is a Research Professor at AI-Explain You Science (AIEYS) focused on embedded systems, power electronics, and AI applications.", links: [] },
    { name: "Dr. Tarandeep Kaur Bhatia", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.TarandeepKaurBhatia.html", img: "../assets/images/tarandeep.jpeg", email: "", uniEmail: "", bio: "Dr. Tarandeep Kaur Bhatia is a Research Professor at AI-Explain You Science (AIEYS) with interests in machine learning, NLP, and data analytics.", links: [] },
    { name: "Dr. Jawwad Sami Ur Rahman", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.JawwadSamiUrRahman.html", img: "../assets/images/Jawwad.jpeg", email: "", uniEmail: "", bio: "Dr. Jawwad Sami Ur Rahman is a Research Professor at AI-Explain You Science (AIEYS), contributing to AI research and advanced algorithmic development.", links: [] },
    { name: "Prof. Michael Onyema Edeh, PhD", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.MichaelOnyemaEdeh.html", img: "../assets/images/michael-edeh.jpeg", email: "", uniEmail: "", bio: "Prof. Michael Onyema Edeh, PhD is a Research Professor at AI-Explain You Science (AIEYS) with expertise in educational technology and AI-driven learning systems.", links: [] },
    { name: "Prof. Dr. Inam Ullah", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Prof.Dr.InamUllah.html", img: "../assets/images/Inam Ullah.jpg", email: "", uniEmail: "", bio: "Prof. Dr. Inam Ullah is a Research Professor at AI-Explain You Science (AIEYS) with expertise in wireless communications, 5G/6G technologies, and AI.", links: [] },
    { name: "Prof. Dr. Salma EL HAJJAMI", cred: "PhD, Research Professor", role: "Research Professor, Ibn Zohr University \u2014 AIEYS", group: "Research Professor", file: "Prof.Dr.SalmaELHAJJAMI.html", img: "../assets/images/salma-el-hajjami.jpeg", email: "", uniEmail: "", bio: "Prof. Dr. Salma EL HAJJAMI is a Research Professor at Ibn Zohr University and AI-Explain You Science (AIEYS), specializing in information security, cryptography, and AI.", links: [] },
    { name: "Dr. Namreen Asif", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.NamreenAsif.html", img: "../assets/images/Namreen.webp", email: "", uniEmail: "", bio: "Dr. Namreen Asif is a Research Professor at AI-Explain You Science (AIEYS) with research interests in machine learning, data science, and AI applications.", links: [] },
    { name: "Dr. Shiva Shankar Reddy", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.ShivaShankarReddy.html", img: "../assets/images/shiva.jpeg", email: "", uniEmail: "", bio: "Dr. Shiva Shankar Reddy is a Research Professor at AI-Explain You Science (AIEYS) specializing in AI, deep learning, and computer vision.", links: [] },
    { name: "Dr. Ahthasham Sajid", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.AhthashamSajid.html", img: "../assets/images/ahthasham_sajid.jpeg", email: "", uniEmail: "", bio: "Dr. Ahthasham Sajid is a Research Professor at AI-Explain You Science (AIEYS) with expertise in cybersecurity, cloud computing, and AI.", links: [] },
    { name: "Dr. Anjum Nazir", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.AnjumNazir.html", img: "../assets/images/anjum_nazir.png", email: "", uniEmail: "", bio: "Dr. Anjum Nazir is a Research Professor at AI-Explain You Science (AIEYS) specializing in AI-driven analytics, deep learning, and smart systems.", links: [] },
    { name: "Dr. Veerpratap Meena", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.VeerpratapMeena.html", img: "../assets/images/veerpratap_meena.jpeg", email: "", uniEmail: "", bio: "Dr. Veerpratap Meena is a Research Professor at AI-Explain You Science (AIEYS) with research interests in power systems, renewable energy, and machine learning.", links: [] },
    { name: "Dr. Mohammad Shahnawaz Shaikh", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.MohammadShahnawazShaikh.html", img: "../assets/images/Mohammad_shahnawaz_shaikh.jpeg", email: "", uniEmail: "", bio: "Dr. Mohammad Shahnawaz Shaikh is a Research Professor at AI-Explain You Science (AIEYS), contributing to AI research and technology education.", links: [] },
    { name: "Dr. Shikha Khullar", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.ShikhaKhullar.html", img: "../assets/images/Shikha Khullar.jpeg", email: "", uniEmail: "", bio: "Dr. Shikha Khullar is a Research Professor at AI-Explain You Science (AIEYS) specializing in natural language processing and machine learning.", links: [] },
    { name: "Dr. Saadullah Farooq Abbasi", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.Saadullah.html", img: "../assets/images/saadullah_farooq_abbasi.jpeg", email: "", uniEmail: "", bio: "Dr. Saadullah Farooq Abbasi is a Research Professor at AI-Explain You Science (AIEYS) with expertise in signal processing, biomedical engineering, and AI.", links: [] },
    { name: "Dr. Muhammad Abul Hassan", cred: "PhD, Research Professor", role: "Research Professor \u2014 AIEYS", group: "Research Professor", file: "Dr.Muhammad.Abul.Hassan.html", img: "../assets/images/MuhammadAbulHassan.png", email: "", uniEmail: "", bio: "Dr. Muhammad Abul Hassan is a Research Professor at AI-Explain You Science (AIEYS), focusing on AI applications, machine learning, and advanced computing.", links: [] },

    // Post-Doctoral Research Fellows
    { name: "Dr. Fatima Zahra Ouariach", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "Dr.FatimaZahraOuariach.html", img: "../assets/images/fatima_zahra_ouariach.jpeg", email: "", uniEmail: "", bio: "Dr. Fatima Zahra Ouariach is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) specializing in cybersecurity, IoT, and AI-driven security systems.", links: [] },
    { name: "Dr. Soufiane Ouariach", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "Dr.SoufianeOuariach.html", img: "../assets/images/soufiane_ouariach.jpeg", email: "", uniEmail: "", bio: "Dr. Soufiane Ouariach is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) with expertise in cybersecurity and AI.", links: [] },
    { name: "Dr. Ghita Ibrahimi", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "Dr.Ghita.Ibrahimi.html", img: "../assets/images/ghita_ibrahimi.jpeg", email: "", uniEmail: "", bio: "Dr. Ghita Ibrahimi is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) with research interests in machine learning and data science.", links: [] },
    { name: "Dr C Kishor Kumar Reddy", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "Dr.CKishorKumarReddy.html", img: "../assets/images/Dr.Kishor.jpeg", email: "", uniEmail: "", bio: "Dr. C Kishor Kumar Reddy is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) specializing in AI, data mining, and intelligent systems.", links: [] },
    { name: "Dr P.R. Anisha", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "Dr.P.R.Anisha.html", img: "../assets/images/anisha.jpeg", email: "", uniEmail: "", bio: "Dr. P.R. Anisha is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) with expertise in AI, machine learning, and computational intelligence.", links: [] },
    { name: "Dr. Chaymae Hamieddine", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "Dr.Chaymae.Hamieddine.html", img: "../assets/images/chaymae_hamieddine.jpeg", email: "", uniEmail: "", bio: "Dr. Chaymae Hamieddine is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) focused on AI research and advanced computing applications.", links: [] },
    { name: "Dr. Chigurupati Ravi Swaroop", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "Dr.chigurupati_ravi_swaroop.html", img: "../assets/images/chigurupati_ravi_swaroop.jpg", email: "", uniEmail: "", bio: "Dr. Chigurupati Ravi Swaroop is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) with research interests in AI and machine learning.", links: [] },
    { name: "Dr. Arun Arora", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "dr_arun_arora_postdoc.html", img: "../assets/images/Dr_arora.jpeg", email: "", uniEmail: "", bio: "Dr. Arun Arora is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) with a focus on AI research and machine learning applications.", links: [] },
    { name: "Dr. Ayesha Heena", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "Dr.heena.html", img: "../assets/images/Dr. Heena.jpeg", email: "", uniEmail: "", bio: "Dr. Ayesha Heena is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) specializing in biomedical informatics and AI-driven healthcare solutions.", links: [] },
    { name: "Dr. Muhammad Zeeshan", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "Dr. Muhammad Zeeshan.html", img: "../assets/images/Dr.muhammad Zeeshan.jpeg", email: "", uniEmail: "", bio: "Dr. Muhammad Zeeshan is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS), contributing to AI research and technology development.", links: [] },
    { name: "Dr. Binju Saju", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "Dr Binju.html", img: "../assets/images/Dr.Binju.jpeg", email: "", uniEmail: "", bio: "Dr. Binju Saju is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) with expertise in AI and computational intelligence.", links: [] },
    { name: "Dr. Amrutha Muralidharan Nair", cred: "PhD, Post-Doctoral Research Fellow", role: "Post-Doctoral Research Fellow \u2014 AIEYS", group: "Post-Doctoral Research Fellow", file: "dr-amrutha.html", img: "../assets/images/Amruta.jpeg", email: "", uniEmail: "", bio: "Dr. Amrutha Muralidharan Nair is a Post-Doctoral Research Fellow at AI-Explain You Science (AIEYS) with research interests in AI, bioinformatics, and healthcare AI applications.", links: [] },

    // Research Scientists
    { name: "Memoona Sadaf", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Memoona.html", img: "../assets/images/memoona.jpg", email: "", uniEmail: "", bio: "Memoona Sadaf is a Research Scientist at AI-Explain You Science (AIEYS) working on AI research and data science applications.", links: [] },
    { name: "Pir Amad Ali Shah", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "PirAmadAliShah.html", img: "../assets/images/pir_amad_ali_shah.jpeg", email: "", uniEmail: "", bio: "Pir Amad Ali Shah is a Research Scientist at AI-Explain You Science (AIEYS) contributing to AI research and scientific computing.", links: [] },
    { name: "Dr. Yahya Fikri", cred: "PhD, Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Dr.Yahya_Fikri.html", img: "../assets/images/yahya_fikri.jpeg", email: "", uniEmail: "", bio: "Dr. Yahya Fikri is a Research Scientist at AI-Explain You Science (AIEYS) with expertise in AI and advanced data analytics.", links: [] },
    { name: "K. V. S. S. Murthy", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Dr.kvss_murthy.html", img: "../assets/images/kvss_murthy.jpeg", email: "", uniEmail: "", bio: "K. V. S. S. Murthy is a Research Scientist at AI-Explain You Science (AIEYS), contributing to AI research and scientific innovation.", links: [] },
    { name: "Taminul Islam", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Taminul.Islam.html", img: "../assets/images/taminul.jpeg", email: "", uniEmail: "", bio: "Taminul Islam is a Research Scientist at AI-Explain You Science (AIEYS) with interests in machine learning and AI applications.", links: [] },
    { name: "Hajar Warka", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Hajar_Warka.html", img: "../assets/images/Hajar_Warka.jpg", email: "", uniEmail: "", bio: "Hajar Warka is a Research Scientist at AI-Explain You Science (AIEYS) specializing in AI and data science research.", links: [] },
    { name: "Hassan Warka", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Hassan_Warka.html", img: "../assets/images/Hassan_Warka.jpg", email: "", uniEmail: "", bio: "Hassan Warka is a Research Scientist at AI-Explain You Science (AIEYS) contributing to AI research and innovation.", links: [] },
    { name: "Muhammad Tehmasib Ali Tashfeen", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "MuhammadTehmasibAliTashfeen.html", img: "../assets/images/tehmasib.jpeg", email: "", uniEmail: "", bio: "Muhammad Tehmasib Ali Tashfeen is a Research Scientist at AI-Explain You Science (AIEYS) working in AI research and development.", links: [] },
    { name: "Hafiz M AttaUllah", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "attaullah.html", img: "../assets/images/Hafiz.webp", email: "", uniEmail: "", bio: "Hafiz M AttaUllah is a Research Scientist at AI-Explain You Science (AIEYS) specializing in AI and technology research.", links: [] },
    { name: "Bodhisattwa Baidya", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Bodhisattwa.html", img: "../assets/images/Bodhisattwa.png", email: "", uniEmail: "", bio: "Bodhisattwa Baidya is a Research Scientist at AI-Explain You Science (AIEYS) contributing to AI research and computational intelligence.", links: [] },
    { name: "Kankanala Amrutha", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Kankanala.Amrutha.html", img: "../assets/images/amrutha.jpeg", email: "", uniEmail: "", bio: "Kankanala Amrutha is a Research Scientist at AI-Explain You Science (AIEYS) with interests in AI and machine learning applications.", links: [] },
    { name: "Basheer Ahmad", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Basheer.html", img: "../assets/images/Bashir.webp", email: "", uniEmail: "", bio: "Basheer Ahmad is a Research Scientist at AI-Explain You Science (AIEYS) specializing in AI research and intelligent systems.", links: [] },
    { name: "Zaigham Abbas", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Zaigham.html", img: "../assets/images/Zaigham.jpg", email: "", uniEmail: "", bio: "Zaigham Abbas is a Research Scientist at AI-Explain You Science (AIEYS) contributing to AI research and scientific exploration.", links: [] },
    { name: "Misbah Mehboob Awan", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Misbah Mehboob Awan.html", img: "../assets/images/Misbah Mehboob Awan.jpeg", email: "", uniEmail: "", bio: "Misbah Mehboob Awan is a Research Scientist at AI-Explain You Science (AIEYS) with expertise in AI and data science.", links: [] },
    { name: "Ms. Oroos-Arshi", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Oroos.html", img: "../assets/images/oroos.webp", email: "", uniEmail: "", bio: "Ms. Oroos-Arshi is a Research Scientist at AI-Explain You Science (AIEYS) contributing to AI research and development.", links: [] },
    { name: "Usman Haider", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Usman.html", img: "../assets/images/Usman.jpg", email: "", uniEmail: "", bio: "Usman Haider is a Research Scientist at AI-Explain You Science (AIEYS) specializing in AI and emerging technologies.", links: [] },
    { name: "Urwa Sajjad Ahmed Abbasi", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Urwa.html", img: "../assets/images/Urwa1.jpeg", email: "", uniEmail: "", bio: "Urwa Sajjad Ahmed Abbasi is a Research Scientist at AI-Explain You Science (AIEYS) working on AI and machine learning applications.", links: [] },
    { name: "Rocky Kumar", cred: "Research Scientist", role: "Research Scientist \u2014 AIEYS", group: "Research Scientist", file: "Rocky_profile.html", img: "../assets/images/rocky.png", email: "", uniEmail: "", bio: "Rocky Kumar is a Research Scientist at AI-Explain You Science (AIEYS) contributing to AI research and innovation.", links: [] },

    // Junior Research Scientists
    { name: "Daniel Alencar Penha Carvalho", cred: "Junior Research Scientist", role: "Junior Research Scientist \u2014 AIEYS", group: "Junior Research Scientist", file: "Daniel_Alencar.html", img: "../assets/images/Daniel.jpeg", email: "", uniEmail: "", bio: "Daniel Alencar Penha Carvalho is a Junior Research Scientist at AI-Explain You Science (AIEYS) with interests in AI and scientific computing.", links: [] },
    { name: "Munizah Ali", cred: "Junior Research Scientist", role: "Junior Research Scientist \u2014 AIEYS", group: "Junior Research Scientist", file: "Munizah.html", img: "../assets/images/Munizah.jpeg", email: "", uniEmail: "", bio: "Munizah Ali is a Junior Research Scientist at AI-Explain You Science (AIEYS) contributing to AI research and development.", links: [] },
    { name: "Gourab Das", cred: "Junior Research Scientist", role: "Junior Research Scientist \u2014 AIEYS", group: "Junior Research Scientist", file: "Gourab Das.html", img: "../assets/images/dd.webp", email: "", uniEmail: "", bio: "Gourab Das is a Junior Research Scientist at AI-Explain You Science (AIEYS) with interests in AI and machine learning.", links: [] },
    { name: "Arsham Munawar Gill", cred: "Junior Research Scientist", role: "Junior Research Scientist \u2014 AIEYS", group: "Junior Research Scientist", file: "Arsham_Munawar_Gill.html", img: "../assets/images/arsham.jpg", email: "", uniEmail: "", bio: "Arsham Munawar Gill is a Junior Research Scientist at AI-Explain You Science (AIEYS) contributing to AI research and technology innovation.", links: [] },
    { name: "Muhammad Ahmad Ali Qureshi", cred: "Junior Research Scientist", role: "Junior Research Scientist \u2014 AIEYS", group: "Junior Research Scientist", file: "Muhammad_Ahmad_Ali_Qureshi.html", img: "../assets/images/ahmad.jpg", email: "", uniEmail: "", bio: "Muhammad Ahmad Ali Qureshi is a Junior Research Scientist at AI-Explain You Science (AIEYS) with a focus on AI and machine learning applications.", links: [] },
    { name: "Zaheer Abbas", cred: "Junior Research Scientist", role: "Junior Research Scientist \u2014 AIEYS", group: "Junior Research Scientist", file: "Zaheer.html", img: "../assets/images/Zaheer.jpg", email: "", uniEmail: "", bio: "Zaheer Abbas is a Junior Research Scientist at AI-Explain You Science (AIEYS) contributing to AI and data science research.", links: [] },
    { name: "Muhammad Shahmeer Razi", cred: "Junior Research Scientist", role: "Junior Research Scientist \u2014 AIEYS", group: "Junior Research Scientist", file: "Shahmeer.html", img: "../assets/images/Shahmeer.jpg", email: "", uniEmail: "", bio: "Muhammad Shahmeer Razi is a Junior Research Scientist at AI-Explain You Science (AIEYS) with interests in AI research and computing.", links: [] },
    { name: "Akhatar Hussain", cred: "Junior Research Scientist", role: "Junior Research Scientist \u2014 AIEYS", group: "Junior Research Scientist", file: "Akhatar.html", img: "../assets/images/Akhatar.jpg", email: "", uniEmail: "", bio: "Akhatar Hussain is a Junior Research Scientist at AI-Explain You Science (AIEYS) contributing to AI and scientific research.", links: [] },
    { name: "Abdullah Akbar", cred: "Junior Research Scientist", role: "Junior Research Scientist \u2014 AIEYS", group: "Junior Research Scientist", file: "Abdullah_Akbar.html", img: "../assets/images/Abdullah.jpeg", email: "", uniEmail: "", bio: "Abdullah Akbar is a Junior Research Scientist at AI-Explain You Science (AIEYS) with interests in AI and machine learning.", links: [] },

    // Interns
    { name: "Ms. Reyahin Sadiq", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Reyahin.html", img: "../assets/images/Reyahin.jpeg", email: "", uniEmail: "", bio: "Ms. Reyahin Sadiq is an Intern at AI-Explain You Science (AIEYS), gaining hands-on experience in AI research and development.", links: [] },
    { name: "Khadija Tariq Awan", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Khadija.html", img: "../assets/images/Khadija Tariq Awan.png", email: "", uniEmail: "", bio: "Khadija Tariq Awan is an Intern at AI-Explain You Science (AIEYS), contributing to AI research and gaining practical experience.", links: [] },
    { name: "Wajeeh Ahmed", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "wajeeh.html", img: "../assets/images/Wajeeh.jpg", email: "", uniEmail: "", bio: "Wajeeh Ahmed is an Intern at AI-Explain You Science (AIEYS), working on AI research and technology projects.", links: [] },
    { name: "Wajida Bano", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Wajida.html", img: "../assets/images/Wajida.jpg", email: "", uniEmail: "", bio: "Wajida Bano is an Intern at AI-Explain You Science (AIEYS), gaining experience in AI research and development.", links: [] },
    { name: "Syeda Noor Ul Ain Bukhari", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Syeda.Noor.Ul.Ain.Bukhari.html", img: "../assets/images/noor.jpg", email: "", uniEmail: "", bio: "Syeda Noor Ul Ain Bukhari is an Intern at AI-Explain You Science (AIEYS), contributing to AI research and scientific projects.", links: [] },
    { name: "Malaika Adnan", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Malaika.html", img: "../assets/images/Malaika.jpeg", email: "", uniEmail: "", bio: "Malaika Adnan is an Intern at AI-Explain You Science (AIEYS), gaining practical experience in AI and technology development.", links: [] },
    { name: "Muhammad Dawood", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "daood.html", img: "../assets/images/daood.webp", email: "", uniEmail: "", bio: "Muhammad Dawood is an Intern at AI-Explain You Science (AIEYS), working on AI research and development projects.", links: [] },
    { name: "Tahoora Amjad", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Tahoora_Amjad.html", img: "../assets/images/Tahoora.jpeg", email: "", uniEmail: "", bio: "Tahoora Amjad is an Intern at AI-Explain You Science (AIEYS), gaining experience in AI research and practical applications.", links: [] },
    { name: "Saleha Noor", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Saleha_Noor.html", img: "../assets/images/Saleha.jpeg", email: "", uniEmail: "", bio: "Saleha Noor is an Intern at AI-Explain You Science (AIEYS), contributing to AI research and scientific development.", links: [] },
    { name: "Minahil Gulnaz", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Minahil_Gulnaz.html", img: "../assets/images/Minahil.jpeg", email: "", uniEmail: "", bio: "Minahil Gulnaz is an Intern at AI-Explain You Science (AIEYS), gaining hands-on experience in AI and technology research.", links: [] },
    { name: "Areesha Fatima", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Areesha_Fatima.html", img: "../assets/images/Areesha.jpeg", email: "", uniEmail: "", bio: "Areesha Fatima is an Intern at AI-Explain You Science (AIEYS), contributing to AI research and development projects.", links: [] },
    { name: "Aleezay Imran", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Aleezay_Imran.html", img: "../assets/images/Aleezay.jpeg", email: "", uniEmail: "", bio: "Aleezay Imran is an Intern at AI-Explain You Science (AIEYS), gaining practical experience in AI research and technology.", links: [] },
    { name: "Nimra Tariq", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Nimra_Tariq.html", img: "../assets/images/Nimra.jpeg", email: "", uniEmail: "", bio: "Nimra Tariq is an Intern at AI-Explain You Science (AIEYS), contributing to AI research and innovation.", links: [] },
    { name: "Khadija Tul Kubra", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Khadija_Tul_Kubra.html", img: "../assets/images/Khadija Tariq Awan.png", email: "", uniEmail: "", bio: "Khadija Tul Kubra is an Intern at AI-Explain You Science (AIEYS), gaining experience in AI and technology projects.", links: [] },
    { name: "Syeda Hunainah Seerat", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Syeda.Hunainah.Seerat.html", img: "../assets/images/hunainahh_pic.jpeg", email: "", uniEmail: "", bio: "Syeda Hunainah Seerat is an Intern at AI-Explain You Science (AIEYS), contributing to AI research and development.", links: [] },
    { name: "Dua Zainab", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Dua.Zainab.html", img: "../assets/images/dua.png", email: "", uniEmail: "", bio: "Dua Zainab is an Intern at AI-Explain You Science (AIEYS), gaining hands-on experience in AI research.", links: [] },
    { name: "Ishmal Iqbal", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Ishmal.Iqbal.html", img: "../assets/images/ishmal iqbal.jpeg", email: "", uniEmail: "", bio: "Ishmal Iqbal is an Intern at AI-Explain You Science (AIEYS), contributing to AI research and practical applications.", links: [] },
    { name: "Wajeeha Noor", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Wajeeha.Noor.html", img: "../assets/images/noor.jpg", email: "", uniEmail: "", bio: "Wajeeha Noor is an Intern at AI-Explain You Science (AIEYS), gaining experience in AI and technology development.", links: [] },
    { name: "Bushra Hamdani", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "Bushra.Hamdani.html", img: "../people/img/BushraHamdani.jpeg", email: "", uniEmail: "", bio: "Bushra Hamdani is an Intern at AI-Explain You Science (AIEYS), contributing to AI research and innovation.", links: [] },
    { name: "Waseed e Mustafa", cred: "Intern", role: "Intern \u2014 AIEYS", group: "Intern", file: "waseed mustafa.html", img: "../assets/images/waseed pic.jpeg", email: "", uniEmail: "", bio: "Waseed e Mustafa is an Intern at AI-Explain You Science (AIEYS), gaining practical experience in AI research and development.", links: [] }
];

const PLACEHOLDER = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Crect width='100%25' height='100%25' fill='%23e2e8f0'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-size='16' fill='%2394a3b8' font-family='Arial'%3ENo Photo%3C/text%3E%3C/svg%3E";

function generateProfile(p) {
    const linksHtml = p.links && p.links.length > 0
        ? `<div class="profile-section"><h2>External Profiles</h2><ol class="profile-links-list">${p.links.map(l => `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer" class="profile-link">${l.text}</a></li>`).join('\n')}</ol></div>`
        : '';

    const emailHtml = (p.email || p.uniEmail)
        ? `<div class="profile-emails">${p.email ? `<p><span class="label">Gmail:</span> <a href="mailto:${p.email}" class="email-link">${p.email}</a></p>` : ''}${p.uniEmail ? `<p><span class="label">University-email:</span> <a href="mailto:${p.uniEmail}" class="email-link">${p.uniEmail}</a></p>` : ''}</div>`
        : '';

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${p.name} &mdash; AIEYS</title>
<meta name="description" content="Profile of ${p.name}, ${p.role} at AI-Explain You Science (AIEYS).">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap" rel="stylesheet">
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
.profile-photo-wrap{width:180px;height:180px;border-radius:50%;overflow:hidden;border:4px solid #fff;box-shadow:0 4px 20px rgba(37,99,235,.18);margin-bottom:1.25rem;background:#e2e8f0}
.profile-photo-wrap img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.profile-hero h1{font-size:1.7rem;font-weight:700;color:#1e3a8a;margin-bottom:.3rem;line-height:1.2}
.profile-cred{font-size:.95rem;font-weight:600;color:#374151;margin-bottom:.4rem}
.profile-role-badge{display:inline-block;background:#1e40af;color:#fff;font-size:.82rem;font-weight:600;padding:.35rem 1.1rem;border-radius:9999px;letter-spacing:.02em;margin-top:.5rem}
.profile-body{padding:2.25rem 2.5rem}
@media(max-width:600px){.profile-body{padding:1.5rem 1.25rem}}
.profile-section{margin-bottom:2rem}
.profile-section h2{font-family:'Source Serif 4',serif;font-size:1.4rem;font-weight:600;color:#1e3a8a;border-bottom:2px solid #bfdbfe;padding-bottom:.4rem;margin-bottom:1rem}
.profile-emails p{font-size:.95rem;color:#374151;margin-bottom:.4rem}
.profile-emails .label{font-weight:600;color:#1e3a8a;margin-right:.35rem}
.email-link{color:#dc2626;text-decoration:none}
.email-link:hover{text-decoration:underline}
.bio-text{font-size:1rem;line-height:1.85;color:#374151;text-align:justify}
.profile-links-list{margin-left:1.25rem}
.profile-links-list li{margin-bottom:.55rem}
.profile-link{color:#2563eb;font-weight:500;text-decoration:none;transition:color .2s}
.profile-link:hover{color:#1d4ed8;text-decoration:underline}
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
        <img src="${p.img}" alt="Photo of ${p.name}" onerror="this.onerror=null;this.src='${PLACEHOLDER}';">
      </div>
      <h1>${p.name}</h1>
      <p class="profile-cred">${p.cred}</p>
      <span class="profile-role-badge">${p.group} &mdash; AI-EYS</span>
    </div>
    <div class="profile-body">
      <div class="profile-section">
        <h2>${p.role}</h2>
        ${emailHtml}
      </div>
      <div class="profile-section">
        <h2>Biography</h2>
        <p class="bio-text">${p.bio}</p>
      </div>
      ${linksHtml}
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

let count = 0;
for (const p of people) {
    const outputPath = path.join(profileDir, p.file);
    // Ensure subdirectory exists (for files like "Dr. Muhammad Zeeshan.html" which have no subpath)
    const dir = path.dirname(outputPath);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(outputPath, generateProfile(p), 'utf8');
    console.log(`Created: ${p.file}`);
    count++;
}

console.log(`\nDone! Created ${count} profile pages in: ${profileDir}`);
