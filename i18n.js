// ─── i18n.js — justwhitee · Matteo Fontolan ──────────────────────────────────
// Automatic language detection (IT/EN) with user-override toggle.
// Usage: add data-i18n="key" or data-i18n-html="key" to any static element.
// Card builders use window.t('key') for dynamic content.
// ─────────────────────────────────────────────────────────────────────────────

(function () {
    'use strict';

    // ── DETECTION ────────────────────────────────────────────────────────────
    function detectLang() {
        const stored = localStorage.getItem('jw_lang');
        if (stored === 'en' || stored === 'it') return stored;
        const browser = (navigator.language || navigator.userLanguage || 'en')
                            .slice(0, 2).toLowerCase();
        return browser === 'it' ? 'it' : 'en';
    }

    window.currentLang = detectLang();

    // ── TRANSLATIONS ─────────────────────────────────────────────────────────
    const T = {
        en: {
            // ── Home: nav ────────────────────────────────────────────────────
            'nav.about':      '// about',
            'nav.projects':   '// projects',
            'nav.skills':     '// skills',
            'nav.bento':      '// bento',
            'nav.toolbox':    '// toolbox',
            'nav.cv':         '// cv',
            'nav.menu':       '// menu',
            'a11y.skip':      'Skip to content',

            // ── Home: hero ───────────────────────────────────────────────────
            'hero.eyebrow':      '// hello world it\'s justwhitee',
            'hero.role_tag':     'MSc Computer Engineering · Università di Bologna',
            'hero.desc':         "I work on projects that mix hardware and software. I like getting my hands dirty (and often frustrated) with Edge and IoT systems, GPUs, and the occasional DIY build. I'm endlessly curious, and convinced you never really know something until you understand exactly how it works underneath.",
            'hero.btn_projects': 'View Projects',
            'hero.btn_cv':       'Curriculum',
            'hero.scroll':       'scroll',

            // ── Home: about ──────────────────────────────────────────────────
            'about.label':   '// 01 · about me',
            'about.title':   'Engineer on paper,<br><span class="accent">tinkerer at heart</span>',
            'about.badge':   'BSc grade',
            'about.p1':      "I'm a Computer Engineering student at the University of Bologna (Alma Mater Studiorum), currently pursuing my Master's Degree, but I originally come from a small, quiet town (really!) in Italy.",
            'about.p2':      "I like understanding how things actually work, and that curiosity is basically what got me here, from real-time systems to IoT, to AI, and much more.",
            'about.p3_html': "When I'm not staring at a terminal, I'm likely eating sushi 🍣, drawing caricatures, overthinking a graphic design layout 🖱️, or lately tinkering with 3D printing and electronics 🔧.<br> I believe <em>knowledge is worthless if it's not shared</em>.",

            // ── Home: projects ───────────────────────────────────────────────
            'projects.label':         '// 02 · projects',
            'projects.title':         'My <span class="accent">projects</span>',
            'projects.sub':           'Selected work from university courses, internships, and personal experiments.',
            'projects.contrib_label': 'with',
            'projects.view_all':      'View all projects',
            'projects.page_label':    '// projects',
            'projects.page_sub':      "Everything I've built, from university coursework and internships to personal experiments. The home page only shows a few highlights. Here is the full list.",
            'projects.view_grid':     'View as grid',
            'projects.view_circuit':  'View as circuit',
            'projects.close':         'Close',

            // ── Toolbox page ──────────────────────────────────────────────────
            'toolbox.page_label': '// toolbox',
            'toolbox.title':      '<span>Toolbox</span>',
            'toolbox.page_sub':   'Tools, articles, and other things I find worth sharing, created by me or other people!',
            'section.appearance.title': 'Improve Appearance',
            'resource.deskmat.title': 'BluePrint Wallpaper',
            'resource.deskmat.desc':  'Blueprint-style desktop wallpaper, in two variants.',
            'resource.deskmat.dl_normal': 'Normal',
            'resource.deskmat.dl_blank':  'Blank',
            'section.uni.title':       'Uni',
            'resource.notion.title':   'Notes & Resources',
            'resource.notion.desc':    'A running Notion page with notes, references, and other things worth keeping.',
            'resource.notion.dl_visit': 'Open Notion',
            'section.printing.title':  '3D Printing',
            'resource.nexprint.title': 'Nexprint Profile',
            'resource.nexprint.desc':  '3D models I create and print using my CC2.',
            'resource.nexprint.dl_visit': 'View Profile',
            'section.electronics.title': 'Electronics',
            'resource.fritzing.title': 'Fritzing',
            'resource.fritzing.desc':  'Open-source app I use to sketch breadboard circuits and PCBs.',
            'resource.fritzing.dl_visit': 'Get Fritzing',
            'section.security.title':  'Security',
            'resource.bitwarden.title': 'Bitwarden',
            'resource.bitwarden.desc':  'The password/TOTP/Secret manager I use to keep everything locked down. Has a solid free tier too.',
            'resource.bitwarden.dl_visit': 'Get Bitwarden',

            'section.coding.title':    'Coding Tools',
            'resource.claudecode.title': 'Claude Code',
            'resource.claudecode.desc':  'Terminal coding assistant I use to build and refactor projects.',
            'resource.claudecode.dl_visit': 'Get Claude Code',
            'resource.codex.title':    'Codex',
            'resource.codex.desc':     'Open-source command-line coding agent, handy for a second opinion.',
            'resource.codex.dl_visit': 'Get Codex',

            'proj.edgecv.badge':      'Internship · Thesis',
            'proj.edgecv.tagline':    '🛡️ AI-Driven Contextual Safety System for Industry 5.0',
            'proj.edgecv.desc':       'Modular Computer Vision system replacing physical safety barriers. Deployed on NVIDIA Jetson AGX Orin with YOLO + UniDepth/DepthAnything over ONNX Runtime, robot control via RTDE and real-time proximity awareness for Universal Robots.',
            'proj.edgecv.stat1_lbl':  'Inference',
            'proj.edgecv.stat1_desc': 'on Jetson AGX Orin via TensorRT',
            'proj.edgecv.stat2_lbl':  'Architecture',
            'proj.edgecv.stat2_desc': 'Super-repo with Git Submodules, with Vision and Robot Control strictly decoupled.',

            'proj.hash.badge':   'MSc Course',
            'proj.hash.tagline': '🔓 Multi-Platform SHA-256 Parallel Cracking Suite',
            'proj.hash.desc':    'High-performance SHA-256 cracker comparing NVIDIA CUDA, AMD ROCm/HIP, and multi-core CPU via OpenMP. Kernel optimizations include constant memory, loop unrolling, and dynamic work scheduling.',

            'proj.rack.badge':   'Personal',
            'proj.rack.tagline': '❄️ Smart Cooling &amp; IoT Ecosystem',
            'proj.rack.desc':    'Custom cooling system for a DIY network rack on ESP32-S3. Decoupled, with C++ REST firmware and an Nginx/Docker frontend. Dynamic PWM fan control, OLED night-mode display, real-time web dashboard.',

            'proj.slice.badge':   'Personal',
            'proj.slice.tagline': '🧾 Split Shared Receipts, Down to the Cent',
            'proj.slice.desc':    'Mobile-first PWA for splitting a shared receipt (photo, PDF, or manual entry) among multiple people, item by item. Fully static and offline-capable. OCR and parsing run client-side, with no backend and no accounts.',

            'proj.notes.badge':   'Open Source',
            'proj.notes.tagline': '📝 A Modern Typst Template for University Notes',
            'proj.notes.desc':    'Typst template for clean lecture notes, with a styled cover page, automatic table of contents, callouts and inline annotations. Published on Typst Universe, used in several course-note repos including ICCBD-notes.',

            'proj.spaghetti.badge':   'Open Source',
            'proj.spaghetti.tagline': '🍝 Monitor, Slice and Print from Your Phone',
            'proj.spaghetti.desc':    'Phone-first web app to run your 3D printers. Share a model or a link, place it on the plate in 3D, slice it with the OrcaSlicer CLI (multi-colour and filament mapping included) and print. A queue with timed starts, live status, camera and timelapses keep an eye on every print. Printers plug in through adapters; the first one supports the Elegoo Centauri Carbon 2.',

            // ── Home: skills ─────────────────────────────────────────────────
            'skills.label': '// 03 · skills',
            'skills.title': 'Tech <span class="accent">stack.</span>',
            'skills.sub':   "A focused collection of technologies I've learned to use.",

            // ── Home: experience & education ─────────────────────────────────
            'exp.label':    '// 04 · experience &amp; education',
            'exp.title':    'My <span class="accent">journey</span>',
            'exp.col_work': 'Work',
            'exp.col_edu':  'Education',

            'exp.eyecan.period':  'may 2026 - now',
            'exp.eyecan.role':    'Analyst Programmer / AI Integration Engineer',
            'exp.eyecan.company': 'EyeCan',
            'exp.eyecan.location': '· Bologna, IT',
            'exp.eyecan.desc':    'Practical implementation of ideas, from software development and AI model integration to hands-on management of hardware components.',

            'exp.tutor.period':  'may 2025 - now',
            'exp.tutor.role':    'Didactic Tutor',
            'exp.tutor.company': 'Freelance',
            'exp.tutor.location': '· Ferrara, IT',
            'exp.tutor.desc':    'Academic support for upper secondary students in Computer Science and Mathematics, with a focus on logic and problem solving.',

            'exp.birex.period':  'apr 2025 - oct 2025',
            'exp.birex.role':    'Computer Vision Engineer Intern',
            'exp.birex.company': 'BI-REX Competence Center',
            'exp.birex.location': '· Bologna, IT',
            'exp.birex.desc':    'Development of the EdgeCV4Safety framework on the industrial pilot line, with optimized computer vision pipelines integrated with collaborative robotics UR.',

            'edu.msc.period': 'oct 2025 - in progress',
            'edu.msc.degree': 'Master Degree<br>Computer Engineering',
            'edu.msc.school': 'Università di Bologna',
            'edu.msc.grade':  '// Real-Time Systems · Accelerated Computing and more…',

            'edu.bsc.period': 'oct 2022 - dec 2025',
            'edu.bsc.degree': 'Bachelor Degree<br>Computer Engineering',
            'edu.bsc.school': 'Università di Bologna',
            'edu.bsc.grade':  '// Grade 96/110',

            'edu.hs.period': 'sep 2017 - jul 2022',
            'edu.hs.degree': 'Scientific High School Diploma',
            'edu.hs.school': 'Liceo Galileo Galilei · Adria (RO)',
            'edu.hs.grade':  '// Grade 96/100 · Applied Sciences',

            // ── Home: CTA ────────────────────────────────────────────────────
            'cta.label': "// let's connect",
            'cta.title': 'Want to <span class="accent">work together?</span>',
            'cta.desc':  "I'm open to internships, collaborations, and interesting projects. If you have an idea or just want to chat tech, I'm always up for it.",

            // ── Home: footer ─────────────────────────────────────────────────
            'home.footer_copy': '&copy; YEAR Matteo Fontolan<br>Caricatures, illustrations and graphic design are copyrighted, so ask before reusing them.<br>Code and repositories are <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank">copyleft</a> (unless stated otherwise), because knowledge is meant to be shared.',

            // ── Bento ────────────────────────────────────────────────────────
            'bento.header_label': "// justwhitee's bento",
            'bento.bio':          'Tech enthusiast 👾 | Computer Engineering (M.Sc. WIP) 🧑‍💻 | DIY electronics &amp; 3D printing 🔧 | Foodie 🍣 | Graphic design &amp; caricatures for fun 🖱️',
            'bento.cta':          'Let\'s work together, or just chat about tech. Reach out!💡',
            'bento.gh_load':      'Show my GitHub stats',
            'bento.gh_note':      'Clicking loads data from GitHub and streak-stats.demolab.com, which will see your IP address.',
            'bento.footer_copy':  '&copy; YEAR Matteo Fontolan<br>Caricatures, illustrations and graphic design are copyrighted, so ask before reusing them.<br>Code, repositories and other works/assets are <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank">copyleft</a> (unless stated otherwise), because knowledge is meant to be shared.',

            'card.telegram.title':   'Contact Me ✍️',
            'card.telegram.desc':    'Collaborations? Reach out here or at matteo.fontolan@justwhitee.com',
            'card.paypal.title':     'Support Me 💰',
            'card.paypal.desc':      'Buy me a hot chocolate if you feel like it!',
            'card.amazon.title':     'Amazon Wishlist ✨',
            'card.private_ig.title': 'Me in private 🙈',
            'card.caricature.title': 'Caricatures & Draws ✏️',
            'card.studio.title':     'Tech & Creative Stuff 🖱',

            // ── 404 ──────────────────────────────────────────────────────────
            'notfound.label': '// 404 · page not found',
            'notfound.title': "This page doesn't exist.",
            'notfound.desc':  'The link you followed is broken, expired, or never existed.<br>Maybe you were looking for something else?',
            'notfound.btn':   'Back to home',

            // ── Contacts ─────────────────────────────────────────────────────
            'contacts.header_label': '// contacts',
            'contacts.h1':           "Hi, I'm <span>Matteo</span>!",
            'contacts.bio':          "If you're here, you found something of mine… 😅<br>You can contact me below to return it or let me know where you found it.<br>Thank you! 🙏",
            'contacts.wa.title':     'Message me on WhatsApp',
            'contacts.wa.desc':      'I reply quickly!',
            'contacts.tg.title':     'Message me on Telegram',
            'contacts.phone.title':  'Show Number',
            'contacts.phone.desc':   'Tap to unlock and call',
            'contacts.btn.call':     'Call',
            'contacts.btn.save':     'Save Contact',
            'contacts.footer_back':  '← back to bento',
            'contacts.footer_copy': '&copy; YEAR Matteo Fontolan<br>Caricatures, illustrations and graphic design are copyrighted, so ask before reusing them.<br>Code and repositories are <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank">copyleft</a> (unless stated otherwise), because knowledge is meant to be shared.',
            'contacts.wa_msg':       'Hi Matteo, I found something of yours! 👋',

            // ── CV ────────────────────────────────────────────────────────────
            'cv.header_label': '// curriculum vitae',
            'cv.title':        'Matteo <span>Fontolan</span>',
            'cv.subtitle':     'Computer Engineering and more…',
            'cv.fallback':     "Your browser doesn't support inline PDFs.<br><a href=\"../assets/cvMatteoFontolan.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Open the PDF directly</a>.",
            'cv.btn_download': 'Download CV',
            'cv.btn_open':     'Open in new tab',
            'cv.footer_back':  'back to home',
            'cv.footer_copy': '&copy; YEAR Matteo Fontolan<br>Caricatures, illustrations and graphic design are copyrighted, so ask before reusing them.<br>Code and repositories are <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank">copyleft</a> (unless stated otherwise), because knowledge is meant to be shared.',
        },
        it: {
            // ── Home: nav ────────────────────────────────────────────────────
            'nav.about':      '// about',
            'nav.projects':   '// projects',
            'nav.skills':     '// skills',
            'nav.bento':      '// bento',
            'nav.toolbox':    '// toolbox',
            'nav.cv':         '// cv',
            'nav.menu':       '// menu',
            'a11y.skip':      'Vai al contenuto',

            // ── Home: hero ───────────────────────────────────────────────────
            'hero.eyebrow':      '// hello world it\'s justwhitee',
            'hero.role_tag':     'Ing. Informatica Magistrale · Università di Bologna',
            'hero.desc':         "Mi occupo di progetti che coinvolgono sia hardware che software. Mi piace sporcarmi le mani e litigare con sistemi Edge e IoT, GPU, e qualche progetto DIY. Sono molto curioso, e convinto che non si conosca davvero qualcosa finché non si capisce esattamente come funziona all'interno.",
            'hero.btn_projects': 'Vai ai Progetti',
            'hero.btn_cv':       'Curriculum',
            'hero.scroll':       'scorri',

            // ── Home: about ──────────────────────────────────────────────────
            'about.label':   '// 01 · chi sono',
            'about.title':   'Ingegnere sulla carta,<br><span class="accent">smanettone dentro</span>',
            'about.badge':   'voto triennale',
            'about.p1':      "Sono uno studente di Ingegneria Informatica all'Università di Bologna (Alma Mater Studiorum), attualmente in Magistrale, ma vengo da un piccolo e tranquillo paesino (davvero!) italiano.",
            'about.p2':      "Mi piace capire come funzionano davvero le cose, e alla fine è quello che mi ha portato a lavorare un po' su tutto, dai sistemi real-time all'IoT, all'IA a molto altro ancora.",
            'about.p3_html': "Quando non fisso un terminale, probabilmente sto mangiando sushi🍣, disegnando caricature, perfezionando qualche layout🖱️, o ultimamente smanettando con stampa 3D ed elettronica 🔧.<br>Credo che <em>la conoscenza non valga nulla se non viene condivisa</em>.",

            // ── Home: projects ───────────────────────────────────────────────
            'projects.label':         '// 02 · progetti',
            'projects.title':         'I miei <span class="accent">progetti</span>',
            'projects.sub':           'Progetti selezionati da corsi universitari, tirocini ed esperimenti personali.',
            'projects.contrib_label': 'con',
            'projects.view_all':      'Vedi tutti i progetti',
            'projects.page_label':    '// progetti',
            'projects.page_sub':      "Tutto quello che ho costruito, dai corsi universitari ai tirocini fino agli esperimenti personali. La home mostra solo alcuni punti salienti, qui trovi la lista completa.",
            'projects.view_grid':     'Vedi come griglia',
            'projects.view_circuit':  'Vedi come circuito',
            'projects.close':         'Chiudi',

            // ── Toolbox page ──────────────────────────────────────────────────
            'toolbox.page_label': '// toolbox',
            'toolbox.title':      '<span>Toolbox</span>',
            'toolbox.page_sub':   'Tool, articoli e altre cose che trovo utili da condividere, creati da me o da altri!',
            'section.appearance.title': 'Look',
            'resource.deskmat.title': 'BluePrint Wallpaper',
            'resource.deskmat.desc':  'Sfondo desktop in stile blueprint, in due varianti.',
            'resource.deskmat.dl_normal': 'Normale',
            'resource.deskmat.dl_blank':  'Blank',
            'section.uni.title':       'Uni',
            'resource.notion.title':   'Appunti & Risorse',
            'resource.notion.desc':    'Una pagina Notion in continuo aggiornamento con appunti, riferimenti e altre cose utili.',
            'resource.notion.dl_visit': 'Apri Notion',
            'section.printing.title':  'Stampa 3D',
            'resource.nexprint.title': 'Profilo Nexprint',
            'resource.nexprint.desc':  'Modelli 3D che creo e stampo con la mia CC2.',
            'resource.nexprint.dl_visit': 'Vedi profilo',
            'section.electronics.title': 'Elettronica',
            'resource.fritzing.title': 'Fritzing',
            'resource.fritzing.desc':  'App open-source che uso per progettare circuiti su breadboard e PCB.',
            'resource.fritzing.dl_visit': 'Scarica Fritzing',
            'section.security.title':  'Sicurezza',
            'resource.bitwarden.title': 'Bitwarden',
            'resource.bitwarden.desc':  'Il password/TOTP/Secret manager che uso per tenere tutto al sicuro. Ha anche un buon piano gratuito.',
            'resource.bitwarden.dl_visit': 'Scopri Bitwarden',

            'section.coding.title':    'Strumenti di sviluppo',
            'resource.claudecode.title': 'Claude Code',
            'resource.claudecode.desc':  'Assistente di programmazione da terminale che uso per costruire e rifattorizzare i progetti.',
            'resource.claudecode.dl_visit': 'Scopri Claude Code',
            'resource.codex.title':    'Codex',
            'resource.codex.desc':     'Agente di programmazione open-source da riga di comando, utile per un secondo parere.',
            'resource.codex.dl_visit': 'Scopri Codex',

            'proj.edgecv.badge':      'Tirocinio · Tesi',
            'proj.edgecv.tagline':    '🛡️ Sistema di Sicurezza Contestuale AI-Driven per Industry 5.0',
            'proj.edgecv.desc':       'Sistema modulare di Computer Vision per sostituire le barriere di sicurezza fisiche. Implementato su NVIDIA Jetson AGX Orin con YOLO + UniDepth/DepthAnything via ONNX Runtime, controllo robot via RTDE e rilevamento prossimità in tempo reale per Universal Robots.',
            'proj.edgecv.stat1_lbl':  'Inferenza',
            'proj.edgecv.stat1_desc': 'su Jetson AGX Orin via TensorRT',
            'proj.edgecv.stat2_lbl':  'Architettura',
            'proj.edgecv.stat2_desc': 'Super-repo con Git Submodules, con i componenti Vision e Controller rigorosamente disaccoppiati.',

            'proj.hash.badge':   'Corso Magistrale',
            'proj.hash.tagline': '🔓 Suite Multi-Piattaforma per Cracking SHA-256 Parallelo',
            'proj.hash.desc':    'Cracker SHA-256 ad alte prestazioni che confronta NVIDIA CUDA, AMD ROCm/HIP e CPU multi-core via OpenMP. Ottimizzazioni kernel con constant memory, loop unrolling e scheduling dinamico del lavoro.',

            'proj.rack.badge':   'Personale',
            'proj.rack.tagline': '❄️ Raffreddamento Intelligente &amp; Ecosistema IoT',
            'proj.rack.desc':    'Sistema di raffreddamento personalizzato per un rack di rete DIY su ESP32-S3. Architettura disaccoppiata, con firmware C++ REST e frontend Nginx/Docker. Controllo PWM dinamico delle ventole, display OLED night-mode, dashboard web in tempo reale.',

            'proj.slice.badge':   'Personale',
            'proj.slice.tagline': '🧾 Dividi Scontrini Condivisi, Fino al Centesimo',
            'proj.slice.desc':    'PWA mobile-first per dividere uno scontrino condiviso (foto, PDF o inserimento manuale) tra più persone, articolo per articolo. Completamente statica e offline. OCR e parsing lato client, nessun backend e nessun account.',

            'proj.notes.badge':   'Open Source',
            'proj.notes.tagline': '📝 Un Template Typst Moderno per Appunti Universitari',
            'proj.notes.desc':    'Template Typst per appunti puliti e ordinati, con copertina personalizzata, indice automatico, callout e annotazioni inline. Pubblicato su Typst Universe, usato in diversi repository di appunti tra cui ICCBD-notes.',

            'proj.spaghetti.badge':   'Open Source',
            'proj.spaghetti.tagline': '🍝 Monitora, Slicing e Stampa dal Telefono',
            'proj.spaghetti.desc':    'Web app mobile-first per gestire le stampanti 3D. Condividi un modello o un link, posizionalo sul piatto in 3D, fai lo slicing con la CLI di OrcaSlicer (multicolore e mappatura dei filamenti inclusi) e stampa. Una coda con avvii programmati, stato in diretta, camera e timelapse tengono d\'occhio ogni stampa. Le stampanti si collegano tramite adapter; il primo supporta la Elegoo Centauri Carbon 2.',

            // ── Home: skills ─────────────────────────────────────────────────
            'skills.label': '// 03 · competenze',
            'skills.title': 'Tech <span class="accent">stack</span>',
            'skills.sub':   'Una selezione mirata di tecnologie che ho imparato a usare.',

            // ── Home: experience & education ─────────────────────────────────
            'exp.label':    '// 04 · esperienza &amp; formazione',
            'exp.title':    'Il mio <span class="accent">percorso</span>',
            'exp.col_work': 'Lavoro',
            'exp.col_edu':  'Formazione',

            'exp.eyecan.period':  'mag 2026 - oggi',
            'exp.eyecan.role':    'Analista Programmatore / AI Integration Engineer',
            'exp.eyecan.company': 'EyeCan',
            'exp.eyecan.location': '· Bologna, IT',
            'exp.eyecan.desc':    'Implementazione concreta delle idee, dallo sviluppo software all\'integrazione di modelli di intelligenza artificiale fino alla gestione diretta dei componenti hardware.',

            'exp.tutor.period':  'mag 2025 - oggi',
            'exp.tutor.role':    'Tutor Didattico',
            'exp.tutor.company': 'Privato',
            'exp.tutor.location': '· Ferrara, IT',
            'exp.tutor.desc':    'Supporto accademico per studenti delle scuole superiori in Informatica e Matematica, con focus su logica e problem solving.',

            'exp.birex.period':  'apr 2025 - ott 2025',
            'exp.birex.role':    'Computer Vision Engineer Intern',
            'exp.birex.company': 'BI-REX Competence Center',
            'exp.birex.location': '· Bologna, IT',
            'exp.birex.desc':    'Sviluppo del framework EdgeCV4Safety sulla linea pilota industriale, con pipeline di computer vision ottimizzate integrate con la robotica collaborativa UR.',

            'edu.msc.period': 'ott 2025 - in corso',
            'edu.msc.degree': 'Laurea Magistrale<br>Ingegneria Informatica',
            'edu.msc.school': 'Università di Bologna',
            'edu.msc.grade':  '// Sistemi Real-Time, Calcolo Accelerato e altro…',

            'edu.bsc.period': 'ott 2022 - dic 2025',
            'edu.bsc.degree': 'Laurea Triennale<br>Ingegneria Informatica',
            'edu.bsc.school': 'Università di Bologna',
            'edu.bsc.grade':  '// Voto 96/110',

            'edu.hs.period': 'set 2017 - lug 2022',
            'edu.hs.degree': 'Diploma Scientifico',
            'edu.hs.school': 'Liceo Galileo Galilei · Adria (RO)',
            'edu.hs.grade':  '// Voto 96/100 · Scienze Applicate',

            // ── Home: CTA ────────────────────────────────────────────────────
            'cta.label': '// connettiamoci',
            'cta.title': 'Vuoi <span class="accent">collaborare?</span>',
            'cta.desc':  "Sono aperto a tirocini, collaborazioni e progetti interessanti. Se hai un'idea o vuoi semplicemente parlare di tech, sono sempre disponibile 👀",

            // ── Home: footer ─────────────────────────────────────────────────
            'home.footer_copy': '&copy; YEAR Matteo Fontolan<br>Caricature, illustrazioni e grafica sono protette da copyright. Non riprodurre senza permesso esplicito.<br>Codice e repository sono <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank">copyleft</a> (salvo diversa indicazione), perché la conoscenza va condivisa.',

            // ── Bento ────────────────────────────────────────────────────────
            'bento.header_label': '// justwhitee\'s bento',
            'bento.bio':          'Appassionato di tech 👾 | Ingegneria Informatica (Magistrale WIP) 🧑‍💻 | DIY elettronica e stampa 3D 🔧 | Foodie 🍣 | Grafica e caricature per hobby 🖱️',
            'bento.cta':          'Collaboriamo o parliamo di tech. Contattami!💡',
            'bento.gh_load':      'Mostra le statistiche GitHub',
            'bento.gh_note':      'Il clic carica dati da GitHub e da streak-stats.demolab.com, che vedranno il tuo indirizzo IP.',
            'bento.footer_copy':  '&copy; YEAR Matteo Fontolan<br>Caricature, illustrazioni e grafica sono protette da copyright. Non riprodurre senza permesso esplicito.<br>Codice, repository e altri lavori/asset sono <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank">copyleft</a> (salvo diversa indicazione), perché la conoscenza va condivisa.',

            'card.telegram.title':   'Contattami ✍️',
            'card.telegram.desc':    'Collaborazioni? Scrivimi qui o a matteo.fontolan@justwhitee.com',
            'card.paypal.title':     'Supportami 💰',
            'card.paypal.desc':      'Offrimi una cioccolata calda se ti va!',
            'card.amazon.title':     'Whishlist Amazon ✨',
            'card.private_ig.title': 'Io in privato 🙈',
            'card.caricature.title': 'Caricature & Disegni ✏️',
            'card.studio.title':     'Tech & Roba Creativa 🖱',

            // ── 404 ──────────────────────────────────────────────────────────
            'notfound.label': '// 404 · pagina non trovata',
            'notfound.title': 'Questa pagina non esiste.',
            'notfound.desc':  'Il link che hai seguito è corrotto, scaduto o non è mai esistito.<br>Forse stavi cercando qualcosa di diverso?',
            'notfound.btn':   'Torna alla home',

            // ── Contacts ─────────────────────────────────────────────────────
            'contacts.header_label': '// contatti',
            'contacts.h1':           'Ciao, sono <span>Matteo</span>!',
            'contacts.bio':          "Se sei qui, hai trovato qualcosa di mio… 😅<br>Puoi contattarmi qui sotto per restituirmelo o farmi sapere dove l'hai trovato.<br>Grazie! 🙏",
            'contacts.wa.title':     'Scrivimi su WhatsApp',
            'contacts.wa.desc':      'Rispondo subito!',
            'contacts.tg.title':     'Scrivimi su Telegram',
            'contacts.phone.title':  'Mostra Numero',
            'contacts.phone.desc':   'Tocca per sbloccare e chiamare',
            'contacts.btn.call':     'Chiama',
            'contacts.btn.save':     'Salva Contatto',
            'contacts.footer_back':  '← torna al bento',
            'contacts.footer_copy': '&copy; YEAR Matteo Fontolan<br>Caricature, illustrazioni e grafica sono protette da copyright. Non riprodurre senza permesso esplicito.<br>Codice e repository sono <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank">copyleft</a> (salvo diversa indicazione), perché la conoscenza va condivisa.',
            'contacts.wa_msg':       'Ciao Matteo, ho trovato il tuo oggetto! 👋',

            // ── CV ────────────────────────────────────────────────────────────
            'cv.header_label': '// curriculum vitae',
            'cv.title':        'Matteo <span>Fontolan</span>',
            'cv.subtitle':     'Ingegneria Informatica e molto altro…',
            'cv.fallback':     "Il tuo browser non supporta i PDF incorporati.<br><a href=\"../assets/cvMatteoFontolan.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Apri il PDF direttamente</a>.",
            'cv.btn_download': 'Scarica il CV',
            'cv.btn_open':     'Apri in una nuova scheda',
            'cv.footer_back':  'torna alla home',
            'cv.footer_copy': '&copy; YEAR Matteo Fontolan<br>Caricature, illustrazioni e grafica sono protette da copyright. Non riprodurre senza permesso esplicito.<br>Codice e repository sono <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank">copyleft</a> (salvo diversa indicazione), perché la conoscenza va condivisa.',
        }
    };

    // ── PUBLIC TRANSLATOR ────────────────────────────────────────────────────
    window.t = function (key) {
        const lang = T[window.currentLang] || T.en;
        if (lang[key] !== undefined) return lang[key];
        if (T.en[key] !== undefined) return T.en[key];
        
        console.warn(`Error: Missing translation for key '${key}'`);
        return key;
    };

    // ── LANG TOGGLE BUTTON STATE ─────────────────────────────────────────────
    // Single source of truth for the toggle's label + accessible name, so the
    // visible text and the aria-label can never drift out of sync.
    function updateLangToggleButton(btn) {
        const nextLang = window.currentLang === 'it' ? 'EN' : 'IT';
        btn.textContent = nextLang;
        btn.setAttribute('aria-label', nextLang === 'EN'
            ? 'Switch language to English'
            : 'Cambia lingua in italiano');
    }

    // ── APPLY TRANSLATIONS TO STATIC DOM ────────────────────────────────────
    function applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const val = window.t(el.getAttribute('data-i18n'));
            if (val) el.textContent = val;
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            let val = window.t(el.getAttribute('data-i18n-html'));
            if (val) el.innerHTML = val.replace('YEAR', new Date().getFullYear());
        });
        document.documentElement.lang = window.currentLang;
        const btn = document.getElementById('jw-lang-toggle');
        if (btn) updateLangToggleButton(btn);
    }

    // ── PUBLIC: TOGGLE ───────────────────────────────────────────────────────
    window.toggleLang = function () {
        window.currentLang = window.currentLang === 'it' ? 'en' : 'it';
        localStorage.setItem('jw_lang', window.currentLang);
        applyTranslations();
        const grid = document.getElementById('bento-grid');
        if (grid && typeof loadBento === 'function') {
            grid.innerHTML = '';
            loadBento();
        }
        if (document.getElementById('resources-root') && typeof renderResources === 'function') {
            renderResources();
        }
    };

    // ── INJECT TOGGLE BUTTON INTO NAV ────────────────────────────────────────
    function injectToggle() {
        const controls = document.querySelector('.nav-controls');
        if (!controls || document.getElementById('jw-lang-toggle')) return;
        const btn = document.createElement('button');
        btn.id          = 'jw-lang-toggle';
        btn.type        = 'button';
        btn.title       = 'Switch language / Cambia lingua';
        updateLangToggleButton(btn);
        btn.setAttribute('onclick', 'toggleLang()');
        btn.style.cssText = [
            'background:none',
            'border:1px solid rgba(0,187,201,0.38)',
            'color:var(--accent-bright)',
            'cursor:pointer',
            'font-family:\'JetBrains Mono\',monospace',
            'font-size:var(--fs-xs)',
            'letter-spacing:0.1em',
            'padding:3px 9px',
            'border-radius:999px',
            'transition:background 0.2s,color 0.2s',
            'line-height:1.6',
        ].join(';');
        btn.addEventListener('mouseenter', function () {
            this.style.background = 'rgba(0,187,201,0.12)';
            this.style.color      = '#fff';
        });
        btn.addEventListener('mouseleave', function () {
            this.style.background = 'none';
            this.style.color      = 'var(--accent-bright)';
        });
        controls.appendChild(btn);
    }

    // ── INIT ─────────────────────────────────────────────────────────────────
    document.addEventListener('DOMContentLoaded', function () {
        injectToggle();
        applyTranslations();
    });

})();