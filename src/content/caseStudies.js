/**
 * Case studies — one page per project at /work/[slug].
 *
 * Copy is condensed from the case-study drafts in /docs (diwa-case-study-final,
 * monilog-case-study-final, ronixe-case-study, qiroke-showcase-final,
 * pikamgo-case-study, yisi-showcase) and the project details Lespa confirmed in
 * Dec 2026 (Ronixe and SEED are logo redesigns, Diwa's old logos may be shown,
 * Yisi is a 2025 client identity, SmileDom ran 2022–2024).
 *
 * Images live in /public/work/<folder>/ as web-sized WebP (1800px wide). The
 * full-resolution PNG sets (2400×1800) are one zip per project in
 * /public/downloads/, linked from each page and from /work#downloads.
 * `heading` is the line under the project name in the H1, and `seo` is what search
 * engines show. Both name the kind of work, which the project name alone doesn't.
 *
 * No image here shows an email address, phone number or other personal detail.
 *
 * Slugs match src/content/projects.js and the Sanity `project` slugs, so the
 * Selected Work cards can link to /work/<slug> whichever source they came from.
 */

export const DOWNLOAD_BASE = "/downloads";

const img = (slug, file, alt) => ({ src: `/work/${slug}/${file}.webp`, alt });
const download = (slug, sizeMB, count) => ({
  url: `${DOWNLOAD_BASE}/${slug}-images.zip`,
  sizeMB,
  count,
  format: "PNG, 2400×1800",
});

export const caseStudies = [
  {
    slug: "monilog",
    heading: "Offline finance app: brand, UI/UX and development",
    seo: {
      title: "Moniilog Finance App Case Study",
      description:
        "How Lespa designed and built Moniilog, an offline-first expense tracker for Cameroon: brand identity, UI/UX, Flutter app, web app and WhatsApp bot.",
    },
    category: "Apps & Products",
    thumb: "/work/moniilog/moniilog-01-cover.webp",
    thumbHover: "/work/moniilog/moniilog-04-mobile.webp",
    name: "Moniilog",
    accentVar: "--project-monilog",
    tagline: "A finance app that works with no signal and no sign-up.",
    summary:
      "A free, offline-first personal finance tracker for people without reliable internet or a bank account. Android, web and WhatsApp, designed and built by me, brand to code.",
    tags: ["Brand", "Product Design", "Mobile App", "Web App"],
    meta: [
      ["Client", "Self-initiated"],
      ["Role", "Brand, UI/UX and full-stack development"],
      ["Stack", "Figma, Flutter, Drift (SQLite), React, Vercel"],
      ["Platforms", "Android, web, WhatsApp bot"],
      ["Year", "2026"],
    ],
    liveUrl: "https://moniilog.com",
    sections: [
      {
        heading: "The problem",
        body: [
          "Most personal finance apps assume two things: a stable internet connection and a bank account. In Cameroon, neither is safe to assume.",
          "Money moves through MTN MoMo and Orange Money as much as through banks, data is expensive, and connectivity drops. And nearly every finance app opens with a sign-up wall before it shows you anything.",
        ],
      },
      {
        heading: "The rules I set first",
        body: [
          "Works with no connection: local storage is the single source of truth, and sync comes later as a feature, not a dependency. No sign-up: no email, no password, first transaction in under two minutes. Mobile money is an account type, not a spending category. And bilingual from day one.",
        ],
      },
      {
        heading: "The mark",
        body: [
          "Three rounded bars make the M, and they are also a bar chart, because a month of spending never has equal heights. An arrow rises through the valley of the M, and the middle bar carries a dot, the wallet clasp from the first sketch. One shape, four readings.",
          "Deep teal carries structure. Mint carries movement: the arrow, every positive number, every primary action.",
        ],
      },
      {
        heading: "Built, not just designed",
        body: [
          "Flutter with Drift over SQLite for Android, React for the web app, and a WhatsApp bot for recording money by message. All three share one brand system, so it feels like one product. Data imports and exports in CSV, JSON and XLSX, because data you can't take out isn't really yours.",
        ],
      },
    ],
    images: [
      img("moniilog", "moniilog-01-cover", "Moniilog on a laptop and two phones, with the mark on dark teal."),
      img("moniilog", "moniilog-02-brand-board", "The Moniilog mark, colours and type on one board."),
      img("moniilog", "moniilog-03-web", "The Moniilog web app dashboard."),
      img("moniilog", "moniilog-04-mobile", "Three Moniilog Android screens."),
      img("moniilog", "moniilog-05-analytics-themes", "Analytics screens in light and dark themes."),
      img("moniilog", "moniilog-06-whatsapp-bot", "Recording a transaction through the Moniilog WhatsApp bot."),
    ],
    download: download("moniilog", 10, 6),
  },
  {
    slug: "diwa",
    heading: "Logo redesign and brand guidelines for a solar cooling company",
    seo: {
      title: "Diwa Solar Company Logo Redesign & Branding",
      description:
        "Logo redesign and 32-page brand guidelines for Diwa Innovation, a solar-powered cooling company in Maroua, Cameroon. Concepts, decisions and final logo.",
    },
    category: "Brand Identity",
    thumb: "/work/diwa/diwa-06-brand-in-use.webp",
    thumbHover: "/work/diwa/diwa-02-before-after.webp",
    name: "Diwa",
    accentVar: "--project-diwa",
    tagline: "The mark had to say cool. Three of my concepts said fire.",
    summary:
      "Logo redesign and a full guidelines system for Diwa Innovation, a solar-powered cooling company in Maroua, Cameroon.",
    tags: ["Brand Identity", "Logo Redesign", "Guidelines"],
    meta: [
      ["Client", "Diwa Innovation, Maroua, Cameroon"],
      ["Role", "Logo design, brand identity, guidelines"],
      ["Tools", "Illustrator, Figma"],
      ["Timeline", "2 weeks, delivered May 2026"],
      ["Note", "Identity only. The website is the client's team."],
    ],
    liveUrl: "https://diwa-air.com",
    sections: [
      {
        heading: "The client",
        body: [
          "Diwa builds solar-powered air coolers and refrigerators out of porous terracotta. Water evaporating through fired clay pulls heat out of the air, so it cools without a grid connection, in a region where 40°C is a normal afternoon.",
          "The engineering had already won awards. They came to me to rework the visual identity, which had grown into three competing logos.",
        ],
      },
      {
        heading: "The brief",
        body: [
          "Carry the name: \"Diwa\" means water, life and gentleness in several Lake Chad basin languages. Carry the product: cooling, terracotta, sun. Survive one colour, because it prints on plastic, cardboard, tape and vans. And hold at favicon size, because the brand lives on WhatsApp Business as much as anywhere.",
        ],
      },
      {
        heading: "The decision that mattered",
        body: [
          "Five concepts made it into vector. Three of them read as flames. Two were the most interesting shapes I drew, and they still had to go: a cooling brand whose mark looks like fire is the opposite of the product.",
          "The one that survived is the D as a water drop. A breeze line cuts through it, and the cut forms a leaf inside the drop. Water, air and ecology in one shape, with nothing bolted on. Pull the D out on its own and it is still the brand.",
        ],
      },
      {
        heading: "The system",
        body: [
          "Icon, wordmark and fullmark, each with a defined use and misuse. Four approved colour versions, clear space, minimum sizes down to 20px, and eight rules with a picture each, because a rule without an example gets broken. A 32-page guide in English and French. The mark is live at diwa-air.com.",
        ],
      },
    ],
    images: [
      img("diwa", "diwa-01-cover", "The Diwa fullmark on its cover."),
      img("diwa", "diwa-02-before-after", "Three old Diwa logos beside the single new mark."),
      img("diwa", "diwa-03-concept", "How the D becomes a water drop, breeze line and leaf."),
      img("diwa", "diwa-04-logo-system", "Diwa icon, wordmark and fullmark variants."),
      img("diwa", "diwa-05-guidelines", "Pages from the 32-page Diwa brand guidelines."),
      img("diwa", "diwa-06-brand-in-use", "The Diwa mark on a van, uniforms, a tote bag and a cooler."),
    ],
    download: download("diwa", 8, 6),
  },
  {
    slug: "ronixe",
    heading: "Logo redesign for a software company",
    seo: {
      title: "Ronixe Software Company Logo Redesign",
      description:
        "Logo redesign for Ronixe, a software development company in Bamenda, Cameroon. New wordmark, icon and lockup, from sketches to the live website.",
    },
    category: "Logo Redesign",
    thumb: "/work/ronixe/ronixe-01-cover.webp",
    thumbHover: "/work/ronixe/ronixe-05-stationery-3d.webp",
    name: "Ronixe",
    accentVar: "--project-ronixe",
    tagline: "A mark built around momentum, not machinery.",
    summary:
      "Logo redesign for Ronixe, a software development company in Bamenda. A new wordmark and icon, live on their site today.",
    tags: ["Logo Redesign"],
    meta: [
      ["Client", "Ronixe, Bamenda, Cameroon"],
      ["Role", "Logo redesign"],
      ["Scope", "Wordmark, icon and lockup, light and dark"],
      ["Tools", "Adobe Illustrator, Affinity"],
      ["Year", "2026"],
    ],
    liveUrl: "https://ronixe.com",
    sections: [
      {
        heading: "The problem",
        body: [
          "Ronixe builds web and mobile apps \"from conception to launch\". Their old logo was a plain white wordmark with no icon, so there was nothing for a favicon or app icon, and nothing in the mark that said software or momentum.",
          "The new mark had to say technical and forward-moving without the two clichés every dev agency uses: a </> bracket or a rocket.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "A diagonal upward arrow inside an open rounded square, with the R formed from the negative space where the arrow crosses the frame. The arrow is the launch, and it is also the letter, so nothing sits beside it.",
          "Wordmark, standalone icon and full lockup, each drawn for light and dark separately, because their product ships dark by default and a mark only \"adapted\" for dark mode looks like an afterthought.",
        ],
      },
      {
        heading: "Where it is now",
        body: [
          "Live on ronixe.com, in the header, favicon and social images. What I'd do differently: write a short usage guide with clear space and misuse rules, like Diwa and Qiroke got.",
        ],
      },
    ],
    images: [
      img("ronixe", "ronixe-01-cover", "The Ronixe wordmark beside a 3D render of its R icon."),
      img("ronixe", "ronixe-02-before-after", "The old Ronixe wordmark beside the new mark."),
      img("ronixe", "ronixe-03-exploration", "Sketches and explorations for the Ronixe icon."),
      img("ronixe", "ronixe-04-logo-system", "Ronixe wordmark, icon and lockup in light and dark."),
      img("ronixe", "ronixe-05-stationery-3d", "Ronixe business cards, letterhead and staff badge."),
      img("ronixe", "ronixe-06-digital", "The Ronixe mark on web and social."),
    ],
    download: download("ronixe", 5, 6),
  },
  {
    slug: "qiroke",
    heading: "Brand identity and web design for a tech collective",
    seo: {
      title: "Qiroke Tech Brand Identity & Web Design",
      description:
        "Brand identity, logo system, guidelines and web design for Qiroke, a tech collective offering software, web, branding and digital marketing services.",
    },
    category: "Brand Identity",
    thumb: "/work/qiroke/qiroke-06-stationery-digital.webp",
    thumbHover: "/work/qiroke/qiroke-02-brand-board.webp",
    name: "Qiroke",
    accentVar: "--project-qiroke",
    tagline: "A brand system built for a team, not a single product.",
    summary:
      "Brand identity, guidelines and web design for Qiroke, the tech collective I co-founded, offering five services under one name.",
    tags: ["Brand Identity", "Guidelines", "Web UI"],
    meta: [
      ["Client", "Qiroke (co-founded)"],
      ["Role", "Co-founder, creative director, brand and web"],
      ["Scope", "Logo system, guidelines, homepage"],
      ["Tools", "Figma"],
      ["Year", "2024"],
    ],
    sections: [
      {
        heading: "Context",
        body: [
          "Qiroke offers software development, web development, branding and digital marketing. The brand had to represent a team, not a product, so the mark needed to hold across every service without picking one.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "A flowing Q with the meaning built into the letter, a four-variant colour system for every background it meets, and a homepage built around the visitor's problem instead of a service list. Real feedback from the team on weight, contrast, hierarchy and spacing got fixed directly, and the type and colour system is documented down to letter-spacing.",
          "What I'd do differently: I made the visuals before writing the brand's words. Next time, words first.",
        ],
      },
    ],
    images: [
      img("qiroke", "qiroke-01-cover", "The Qiroke wordmark on its cover."),
      img("qiroke", "qiroke-02-brand-board", "The Qiroke logo, colour palette and typefaces."),
      img("qiroke", "qiroke-03-brand-strategy", "Qiroke brand strategy pages."),
      img("qiroke", "qiroke-04-guidelines", "Qiroke logo usage and specification pages."),
      img("qiroke", "qiroke-05-apparel", "The Qiroke mark on apparel."),
      img("qiroke", "qiroke-06-stationery-digital", "Qiroke proposal, business card, badge, web page and social posts."),
    ],
    download: download("qiroke", 7, 6),
  },
  {
    slug: "pikamgo",
    heading: "Brand identity and UI/UX design for a delivery app",
    seo: {
      title: "PikamGo Delivery App Design & Branding",
      description:
        "Brand identity and UI/UX design for PikamGo, a delivery app in Bamenda, Cameroon, with verified couriers and live package tracking.",
    },
    category: "Apps & Products",
    thumb: "/work/pikamgo/pikamgo-01-cover.webp",
    thumbHover: "/work/pikamgo/pikamgo-04-brand-in-use.webp",
    name: "PikamGo",
    accentVar: "--project-pikamgo",
    tagline: "One app for pickups, errands and local delivery.",
    summary:
      "Brand identity and app design for PikamGo, a delivery app we built under Qiroke to make local delivery in Bamenda trackable and reliable.",
    tags: ["Brand Identity", "Product Design", "Mobile App"],
    meta: [
      ["Client", "PikamGo, a Qiroke product (co-founded)"],
      ["Role", "Creative director, brand and product design"],
      ["Scope", "Logo system, brand identity, app UI/UX"],
      ["Tools", "Figma"],
      ["Year", "2024–2025"],
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "In Bamenda, sending a package meant finding someone going that way, agreeing a price and hoping it arrived. No tracking, no verified courier, no price before you commit. Small vendors lost hours coordinating deliveries by phone.",
        ],
      },
      {
        heading: "Key decisions",
        body: [
          "The P is a folded package carried by arm and hand forms, so care is part of the letter, abstract enough to survive a 24px app icon. Pure geometric options like a hex grip, a monogram or a cube made PikamGo look like every other delivery brand.",
          "International Orange #FF5900 over an early cool blue, because orange says urgency and motion, and blue looked like generic corporate tech. And one name: PicknGo, PiknGo and PikamGo were all in circulation before PikamGo was locked in.",
        ],
      },
      {
        heading: "The product",
        body: [
          "The same orange, type and spacing carried into the app: a directory of verified couriers with ratings, live delivery tracking, and package details with size, priority and drop-off. Development sat with our CTO. My scope was everything the user sees.",
          "What I'd do differently: lock the name before making any collateral.",
        ],
      },
    ],
    images: [
      img("pikamgo", "pikamgo-01-cover", "The PikamGo logo beside three angled phones showing the app."),
      img("pikamgo", "pikamgo-02-user-flow", "PikamGo app screens from request to delivery."),
      img("pikamgo", "pikamgo-03-live-delivery", "Live delivery tracking screens in the PikamGo app."),
      img("pikamgo", "pikamgo-04-brand-in-use", "The PikamGo mark on t-shirts, a cap, a cup and packaging."),
    ],
    download: download("pikamgo", 7, 4),
  },
  {
    slug: "seed",
    heading: "Logo redesign for a digital skills start-up",
    seo: {
      title: "SEED Tech Start-up Logo Redesign",
      description:
        "Logo redesign for SEED, a tech start-up in Bamenda, Cameroon that grows digital skills. Concept, construction grid, colour variations and brand in use.",
    },
    category: "Logo Redesign",
    thumb: "/work/seed/seed-01-cover.webp",
    thumbHover: "/work/seed/seed-05-brand-in-use.webp",
    name: "SEED",
    accentVar: "--project-seed",
    tagline: "Two chevrons, one S, and seeds sprouting at the edges.",
    summary:
      "Logo redesign for SEED (Skill Enhancement & Empowerment through Digitalisation), a Bamenda tech start-up that grows digital skills.",
    tags: ["Logo Redesign", "Brand Identity"],
    meta: [
      ["Client", "SEED, Bamenda, Cameroon"],
      ["Role", "Logo redesign"],
      ["Tools", "Adobe Illustrator"],
      ["Year", "2025"],
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "SEED promotes digital skills and builds technology-driven solutions. Its existing logo needed a cleaner mark that speaks to growth and to digital skills, and that works at app-icon size.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "Two chevrons lock together to form an S, the forward motion of learning. At the edges, small shapes sprout like seeds, so growth is part of the letter instead of a leaf added beside it.",
          "Blue #4892CE carries the structure and orange #F36623 carries the growth. The mark comes with colour variations for light, dark and single-colour use, and was tested on cards, badges and an app icon.",
        ],
      },
    ],
    images: [
      img("seed", "seed-01-cover", "The SEED mark rendered in 3D on dark navy."),
      img("seed", "seed-02-concept", "The SEED concept: two chevrons forming an S, with seeds at the edges."),
      img("seed", "seed-03-construction", "Construction grid for the SEED mark."),
      img("seed", "seed-04-colour-variations", "SEED colour variations on light, dark and brand backgrounds."),
      img("seed", "seed-05-brand-in-use", "SEED business cards, a badge and the app icon."),
    ],
    download: download("seed", 3, 5),
  },
  {
    slug: "smiledom",
    heading: "UI/UX design for a healthcare app",
    seo: {
      title: "SmileDom Healthcare App UI/UX Design",
      description:
        "Mobile app UI/UX design for SmileDom, a preventive healthcare service in Douala, Cameroon: doctor consultations, home visits and health records.",
    },
    category: "Apps & Products",
    thumb: "/work/smiledom/smiledom-01-cover.webp",
    thumbHover: "/work/smiledom/smiledom-03-patient-journey.webp",
    name: "SmileDom",
    accentVar: "--project-smiledom",
    tagline: "Stay healthy before illness starts.",
    summary:
      "Mobile app UI/UX for SmileDom, a preventive healthcare and home medical follow-up service in Douala: consult a doctor, book home visits and keep your records in one place.",
    tags: ["UI/UX Design", "Mobile App"],
    meta: [
      ["Client", "SmileDom, Douala, Cameroon"],
      ["Role", "UI/UX designer"],
      ["Tools", "Figma"],
      ["Year", "2022–2024"],
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "SmileDom offers home medical visits, remote consultations and health screenings. Patients, doctors and admins all needed to find their way around one app easily, including people who don't use many apps.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "I structured the screens and user flows in Figma. For patients: home, consultations, chat with a doctor, prescriptions, appointments and premium plans. For doctors: patient lists and consultation tools covering complaints, history, examinations, diagnostics and treatment. Plus an admin view.",
          "Light layouts and rounded cards, with the three brand colours used as signals: lime for actions, blue for information, amber for highlights.",
        ],
      },
    ],
    images: [
      img("smiledom", "smiledom-01-cover", "The SmileDom logo beside three angled phones showing the app."),
      img("smiledom", "smiledom-02-brand", "SmileDom colours and type."),
      img("smiledom", "smiledom-03-patient-journey", "SmileDom patient screens from home to a doctor chat."),
      img("smiledom", "smiledom-04-consultation-tools", "SmileDom consultation tools for doctors."),
      img("smiledom", "smiledom-05-membership-plans", "SmileDom membership and premium plan screens."),
    ],
    download: download("smiledom", 8, 5),
  },
  {
    slug: "yisi",
    heading: "Logo, brand identity and website for a catering service",
    seo: {
      title: "Yisi Catering Logo, Branding & Website",
      description:
        "Catering logo design and full brand identity for Yisi Catering Services in Cameroon: a cutlery wordmark, menu, packaging, uniforms and website.",
    },
    category: "Brand Identity",
    thumb: "/work/yisi/yisi-01-cover.webp",
    thumbHover: "/work/yisi/yisi-08-packaging.webp",
    name: "Yisi",
    accentVar: "--project-yisi",
    tagline: "A wordmark built entirely from cutlery.",
    summary:
      "Full brand identity for Yisi Catering Services, caterers of traditional and modern Cameroonian meals for weddings, corporate events and house parties. Logo, brand guide, mockups, print, social media and the website.",
    tags: ["Brand Identity", "Logo Design", "Web Design"],
    meta: [
      ["Client", "Yisi Catering Services, Cameroon"],
      ["Role", "Brand identity designer and web developer"],
      ["Scope", "Logo, brand guide, mockups, menu, flyer, social posts, website"],
      ["Stack", "Next.js, Vercel"],
      ["Year", "2025, updated 2026"],
    ],
    liveUrl: "https://yisi-catering-services.vercel.app",
    aspect: "16/10",
    sections: [
      {
        heading: "The mark",
        body: [
          "Yisi needed a name-led mark people remember, without a separate icon. So the name is the icon: the Y becomes a fork, the I a spoon, the S a place-setting curve and the last I another fork, all resting on a plate, with a chef's hat as the dot.",
          "Three versions, one for each background: on cream or white, on Chef Black, and white on Yisi Orange. Nobody recolours the logo themselves.",
        ],
      },
      {
        heading: "The system",
        body: [
          "Warm, bold and appetising: Yisi Orange #F7931E as the main colour, Sunrise for accents, Chef Black for text and Cream for backgrounds, with Pepper and Eru Green in small doses. Three fonts with one job each: Fredoka for headings because it echoes the round letters in the logo, DM Sans for menus and paragraphs, and Kaushan Script only for the tagline, \"Taste Excellence, Served Fresh\".",
          "A doodle pattern of hats, cups, spoons and leaves ties everything together, with dish tags that mark each meal as traditional, modern or loved by all.",
        ],
      },
      {
        heading: "Brand in use",
        body: [
          "Stationery, staff badges, chef jackets and aprons, takeaway packaging, a roll-up banner and table cards for events, and a delivery van. The team already wore black and orange, so the uniform builds on what they had. Then a printed menu with seven categories, an A5 flyer, social posts and stories, all filled from one menu file so the dishes and prices never disagree.",
        ],
      },
      {
        heading: "The website",
        body: [
          "An animated Next.js site on Vercel: a hero with rotating dishes, the menu with category tabs, events and an enquiry form that opens WhatsApp with the message ready. It runs on the same colours, fonts and menu data as the print work.",
        ],
      },
    ],
    images: [
      img("yisi", "yisi-01-cover", "The Yisi brand guide cover: the cutlery wordmark on a doodle pattern."),
      img("yisi", "yisi-02-logo", "Three versions of the Yisi logo, with clear space and minimum size."),
      img("yisi", "yisi-03-colour", "The Yisi colour palette, led by Yisi Orange."),
      img("yisi", "yisi-04-typography", "Yisi typography: Fredoka, DM Sans and Kaushan Script."),
      img("yisi", "yisi-05-graphic-elements", "The Yisi doodle pattern, buttons, dish tags and dish badge."),
      img("yisi", "yisi-06-stationery", "Yisi business cards, quotation sheet and staff badge."),
      img("yisi", "yisi-07-uniform", "Yisi chef jacket, apron and cap, next to the team at an event."),
      img("yisi", "yisi-08-packaging", "Yisi meal box, juice cup and carry bag."),
      img("yisi", "yisi-09-event", "A Yisi roll-up banner, buffet labels and a table card."),
      img("yisi", "yisi-10-van", "The Yisi delivery van."),
    ],
    download: download("yisi", 8, 10),
  },
  {
    slug: "lespa",
    heading: "Personal brand identity and portfolio website",
    seo: {
      title: "Lespa Personal Brand & Portfolio Website",
      description:
        "How Mbah Lesky built the Lespa personal brand: logo system, colours, typography, social content and a portfolio website in Next.js.",
    },
    category: "Brand Identity",
    thumb: "/work/lespa/lespa-01-cover.webp",
    thumbHover: "/work/lespa/lespa-04-stationery.webp",
    name: "Lespa",
    accentVar: "--project-lespa",
    tagline: "Calmly confident: one identity for design and code.",
    summary:
      "My own brand as a designer and software engineer: logo system, colour and type, social content, and this website.",
    tags: ["Personal Brand", "Brand Identity", "Web Design"],
    meta: [
      ["Client", "Personal brand"],
      ["Role", "Brand designer, web designer and developer"],
      ["Tools", "Figma, Illustrator, Next.js, Tailwind, Sanity, Vercel"],
      ["Year", "2025–2026"],
    ],
    liveUrl: "https://iamlespa.com",
    sections: [
      {
        heading: "The problem",
        body: [
          "I do brand design and I write code. One identity had to cover both, and stay consistent across social media, documents and the website, without looking like two people.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "A green brand system with a wordmark, an icon and a \"mouse\" symbol. Turf Green #0D6D2B with Soft Linen #EDE7DB and onyx #0E1110, set in Saira and IBM Plex Sans. Colours, type, spacing and components are written down in one core visual document, so every new piece starts from the same rules.",
          "Then I applied it: stationery, a 10-slide portfolio carousel for social media, and this site, built with Next.js and Tailwind, with the projects managed in Sanity and deployed on Vercel.",
        ],
      },
    ],
    images: [
      img("lespa", "lespa-01-cover", "The Lespa wordmark on its cover."),
      img("lespa", "lespa-02-logo-system", "The Lespa wordmark, icon and symbol."),
      img("lespa", "lespa-03-colour-type", "Lespa colours and typefaces."),
      img("lespa", "lespa-04-stationery", "Lespa letterhead, business cards and a mini brand kit."),
      img("lespa", "lespa-05-social-carousel", "A 10-slide Lespa portfolio carousel."),
      img("lespa", "lespa-06-brand-kit", "The Lespa brand kit."),
    ],
    download: download("lespa", 6, 6),
  },
];

/** Home page filter order. */
export const CATEGORIES = ["Brand Identity", "Logo Redesign", "Apps & Products"];

export function getCaseStudy(slug) {
  return caseStudies.find((study) => study.slug === slug) || null;
}

export function getNextCaseStudy(slug) {
  const idx = caseStudies.findIndex((study) => study.slug === slug);
  return caseStudies[(idx + 1) % caseStudies.length];
}
