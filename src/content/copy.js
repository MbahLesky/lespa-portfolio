/**
 * Every word on the page.
 *
 * Verbatim from /docs/lespa-restructure-copy.md — that document is locked, so
 * nothing here may be paraphrased, trimmed or "improved". Edit the doc first.
 *
 * `emphasis` arrays list the standout phrases inside a body string that get the
 * selective hover treatment (structure doc, MOTION SPEC). Each entry must be an
 * exact substring of the copy it belongs to; a phrase that no longer matches
 * simply renders plain, so the copy can never be altered by an emphasis edit.
 */

export const nav = [
  { label: "Work", href: "#work" },
  { label: "What I Do", href: "#what-i-do" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/**
 * The hero's typed lines, split into the beats they are typed in.
 *
 * The rendered copy is always the segments joined, so adding or moving a beat
 * cannot change a word — the break is purely a pause in the typing.
 */
const headlineSegments = [{ text: "Hi," }, { text: " I am Lespa" }];

/**
 * The two roles are the keywords of the whole hero, so they carry their own
 * colour and a hover.
 *
 * `keyword: true` is the only marker needed — the Typewriter styles that segment
 * and nothing else. The words themselves stay exactly as the copy doc has them,
 * with no brackets or hashes around them.
 */
const roleSegments = [
  [
    { text: "A " },
    { text: "# Graphic Designer #", keyword: true },
    { text: " who builds products." },
  ],
  [
    { text: "And a " },
    { text: "< Software Developer >", keyword: true },
    { text: " who designs interfaces." },
  ],
];

/**
 * The phrases the subtext arrives in — each one comes up at once rather than
 * word by word.
 *
 * `subtext` is these joined, so the sentence is whatever this list says and the
 * two can never disagree. Regroup freely; just keep the punctuation attached to
 * the phrase it belongs to.
 */
const subtextPhrases = [
  "I design brands",
  "and interfaces",
  "that feel like you,",
  "then build the websites",
  "and apps they live in.",
];

const joinSegments = (segments) => segments.map((segment) => segment.text).join("");

export const hero = {
  headlineSegments,
  roleSegments,
  subtextPhrases,
  headline: joinSegments(headlineSegments),
  roleLines: roleSegments.map(joinSegments),
  subtext: subtextPhrases.join(" "),
  ctas: {
    primary: { label: "View Projects", href: "#work" },
    secondary: { label: "About Me", href: "#about" },
  },
};

export const intro = {
  body: "I taught myself design because I didn't like how the interfaces I was coding looked. Then I kept both so a brand I design doesn't fall apart the moment someone else has to build it. Let me help carry your vision across, from idea to product.",
  emphasis: ["I taught myself", "I kept both", "from idea to product"],
};

export const whatIDo = {
  label: "What I Do",
  cards: [
    {
      label: "Graphic Design",
      body: "I design logos, visuals, and full brand systems; colors, typography, the whole identity for individuals and businesses. Not just a logo on its own, but everything that has to work together around it.",
      emphasis: ["full brand systems"],
    },
    {
      label: "Web Development",
      body: "I code websites for individuals and businesses, from simple one-page sites to full platform web apps, I build all by hand. No templates, no page builders.",
      emphasis: ["all by hand"],
    },
    {
      label: "Mobile Development",
      body: "I build custom Android and iOS applications for productivity or business use.",
      emphasis: ["Android and iOS"],
    },
  ],
};

export const process = {
  label: "Process",
  steps: [
    {
      title: "Reach Out",
      body: "Tell me the idea of whatever you're building or want designed. I will read every message myself, and get back to you within a day.",
      emphasis: ["I will read every message myself", "within a day"],
    },
    {
      title: "Research",
      body: "Then, I'll look into what actually fits you, who you're talking to, what's already out there, what's been tried before. Not just moodboards, real digging.",
      emphasis: ["real digging"],
    },
    {
      title: "Define/Sketch",
      body: "Then I sketch it out. The concepts, the flow, the structure, whether it's your brand, your site, or your app. This is where your idea starts taking real shape.",
      emphasis: ["taking real shape"],
    },
    {
      title: "Design/Build",
      body: "Once we agree on the direction, I then head on to implement. I design, code and build it.",
      emphasis: ["I design, code and build it"],
    },
    {
      title: "Present and Deploy",
      body: "Lastly, I show you how it actually feels and how to use it, not just how it looks in a mockup. Then we ship it live so you or others can start using.",
      emphasis: ["ship it live"],
    },
  ],

  /**
   * The Reach Out sample exchange — the chat-bubble showcase (Brice Clain
   * reference), shown in place of a step image on the first step.
   *
   * The message text is locked copy from the doc. The times and the day divider
   * are not: they are the chrome of the mock, here so the exchange reads as a
   * real conversation rather than a transcript. Adjust them freely.
   *
   * `from` decides the side and colour. "lespa" is the phone's owner — right,
   * green, with delivery ticks — so the visitor reads the conversation from
   * Lespa's side of it. Flip these to put the client on the right instead.
   */
  reachOutExchange: {
    day: "Today",
    messages: [
      { from: "client", text: "Hi Lespa, I need a logo and flyer for my business.", time: "9:04 am" },
      {
        from: "client",
        text: "Not an AI logo, please, I want something professional.",
        time: "9:04 am",
      },
      { from: "lespa", text: "Say no more, I design everything by hand.", time: "9:06 am" },
      {
        from: "client",
        text: "And then, is it also possible to have a website or something like that for the whole business?",
        time: "9:07 am",
      },
      {
        from: "lespa",
        text: "Very possible. I'll handle everything. I will do a proposal first, then I build it once it's approved.",
        time: "9:09 am",
      },
      { from: "client", text: "So what's the way forward?", time: "9:10 am" },
      {
        from: "lespa",
        text: "Tell me more about the business, and we start from there.",
        time: "9:11 am",
      },
      {
        from: "client",
        text: "Alright then...",
        time: "9:11 am",
      },
      {
        from: "client",
        text: "...",
        time: "9:12 am",
      },
    ],
  },
  closing: {
    body: "At every step, we talk it through together. The goal was never something generic, something that feels like a template you've scrolled past before. It's something that feels like you. Intentional. From your roots.",
    emphasis: ["feels like you", "From your roots"],
  },
};

export const about = {
  label: "About",
  bio: [
    {
      body: "I'm Mbah Lesky, but you can call me Lespa. I'm a graphic designer and software engineer based in Bamenda, Cameroon.",
      emphasis: ["Mbah Lesky", "Lespa", "Bamenda, Cameroon"],
    },
    {
      body: "I started building simple websites in 2019. They worked, but I didn't like how they looked, mine or most other people's. So in 2021 I got into graphic design, chasing better colors, fonts, and structure. But even with that, something didn't click. The feel was missing. A nice interface still isn't the same as an easy one. So in 2022 I moved into UI/UX to fix that. By late 2022, I'd picked up Flutter and mobile development too.",
      emphasis: ["The feel was missing"],
    },
    {
      body: "I taught myself all of it. No mentor, no bootcamp, just building things, breaking them, and building again. Across client work, business projects, and a long list of personal ones, some of which made it online and some didn't. Somewhere in that process, graphic design and software development stopped feeling like two jobs with UI/UX standing between them. They became one job to me.",
      emphasis: ["I taught myself", "They became one job to me"],
    },
    {
      body: "While studying software engineering at university, I had a part-time job teaching web development and graphic design. Mostly, I was figuring out alongside my students what I actually wanted to be good at. What I landed on is simple: brands and products that feel intentional, not generic. That's still the standard I hold every project to, whether I'm building the brand, the visuals, or acting as creative director on someone else's.",
      emphasis: ["intentional, not generic"],
    },
  ],
  roleSplit: [
    {
      heading: "By Day, I am a Part Designer",
      items: [
        "Brand identity & logo design",
        "Visual systems & style guides",
        "UI/UX design",
        "Making it feel like you, not a template",
      ],
    },
    {
      heading: "By Night, I am a Part Coder",
      items: [
        "React & Next.js",
        "Flutter, for Android and iOS",
        "Clean, maintainable code",
        "No page builders, ever",
      ],
    },
  ],
  offHours: {
    body: "When I'm not working, I'm watching a movie or halfway through whatever series or anime has my attention that week. I read too, when I remember to put the screen down.",
    emphasis: ["put the screen down"],
  },
  boundaries: {
    heading: "What I don't do",
    paragraphs: [
      {
        body: "I use AI, mostly in research, to get ideas moving faster. I don't let it think for me, design for me, or build something I don't understand myself. I don't use AI-generated visuals, and I don't hand a project to AI without knowing exactly what's happening underneath it.",
        emphasis: ["I don't let it think for me"],
      },
      {
        body: "I don't use page builders or templates either. Every project gets designed and built from scratch, because a template can look nice, but it can't feel like you.",
        emphasis: ["built from scratch"],
      },
      {
        body: "And I don't rush. I have a process for a reason. Each of the outlined steps above needs its own time to come out right.",
        emphasis: ["I don't rush"],
      },
    ],
  },
  /**
   * Labelled chips, no descriptive copy (structure doc §6).
   *
   * TODO: asset needed — assets doc §6, "Tool icon set (12 total, as logo marks
   * or simple icon chips)". Text chips stand in until those SVGs are provided.
   */
  tools: [
    {
      heading: "Design Tools",
      items: [
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Adobe InDesign",
        "Affinity",
        "Canva",
        "Figma",
      ],
    },
    {
      heading: "Development Tools",
      items: [
        "HTML / CSS / JavaScript",
        "React / Next.js",
        "Tailwind CSS",
        "Flutter",
        "XAMPP",
        "Firebase / Supabase",
      ],
    },
    {
      heading: "Specializations",
      items: [
        "Graphic Designer",
        "Logo",
        "Brand Identity",
        "Software Engineer",
        "Web Design",
        "Web Developer",
        "Mobile App",
        "Flutter",
        "Next.js",
      ],
    },
  ],
};

export const contact = {
  label: "Contact",
  introLine: "Have something to design/build? Tell me about it.",
  fields: {
    name: "Name",
    email: "Email",
    message: "Message",
  },
  submit: "Send message",
  success: "Thanks, your message is in. I'll reply within a day.",
  failure: "That didn't send. Try again, or email me directly.",
  /**
   * Direct routes, beside the form. The footer keeps its icon row; here the same
   * accounts are spelled out as handles so they can be read and copied.
   *
   * TODO: confirm before launch — `email` is the personal address on file. Swap
   * in whichever address should be public.
   */
  direct: {
    heading: "Or reach me directly",
    email: "mbahlesky2@gmail.com",
    phone: "+237 6 79 68 26 26",
  },
};

export const footer = {
  handle: "@iamlespa",
  builtWith: "Built with Next.js, Tailwind CSS and Framer Motion.",
};

/**
 * TODO: asset needed — assets doc §8 lists the seven social icons but no
 * handles. These URLs follow the @iamlespa handle from the copy doc; confirm
 * each profile URL before launch.
 */
export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/iamlespa", username: "iamlespa" },
  { label: "GitHub", href: "https://github.com/MbahLesky", username: "MbahLesky" },
  { label: "Facebook", href: "https://www.facebook.com/iamlespa", username: "iamlespa" },
  { label: "X", href: "https://x.com/iamlespa", username: "iamlespa" },
  { label: "Instagram", href: "https://www.instagram.com/iamlespa", username: "iamlespa" },
  { label: "TikTok", href: "https://www.tiktok.com/@iamlespa", username: "iamlespa" },
  { label: "Behance", href: "https://www.behance.net/iamlespa", username: "iamlespa" },
  { label: "Dribbble", href: "https://dribbble.com/iamlespa", username: "iamlespa" },
  { label: "Pinterest", href: "https://www.pinterest.com/IamLespa/", username: "IamLespa" },
];

/**
 * 2026 "Calm signal" refresh — copy for the redesigned sections.
 *
 * These lines come from the approved brand refresh proposal. Where a section
 * reuses copy from above (process steps, the chat, the bio, the role split, the
 * boundaries), it reads it from there, so the locked copy stays the source.
 */
export const links = {
  whatsapp: "https://wa.me/237679682626",
  email: "mailto:mbahlesky2@gmail.com",
};

export const heroRefresh = {
  eyebrow: "Lespa · Bamenda, Cameroon",
  /**
   * Readable in three seconds. Only the two words that say who Lespa is,
   * "designer" and "code", take the Leaf accent.
   */
  headline: [
    { text: "The " },
    { text: "designer", accent: true },
    { text: " who writes " },
    { text: "code", accent: true },
    { text: "." },
  ],
  subtext: "I design your brand, then build the website or app it lives in.",
  skills: ["Brand identity", "UI/UX design", "Web apps", "Mobile apps"],
  ctas: {
    primary: { label: "Start a project", href: "#contact" },
    secondary: { label: "Chat on WhatsApp", href: links.whatsapp },
  },
  badge: { name: "Mbah Lesky", role: "Designer and developer" },
};

/** The proof strip under the hero. `brands` is filled from the project list. */
export const proof = [
  { value: "Since 2019", label: "building for the web" },
  { value: "{count} brands", label: "in the portfolio" },
  { value: "Design + code", label: "one person, start to finish" },
  { value: "By hand", label: "no templates, no AI logos" },
];

export const introRefresh = {
  eyebrow: "01 · Intro",
  heading: "Design and code, as one job.",
};

export const servicesRefresh = {
  eyebrow: "02 · Services",
  heading: "What I do",
  aside: "Each service can stand alone, or I can take your project from the first logo sketch to the app in the store.",
  cards: [
    {
      tag: "Branding",
      label: "Graphic design",
      href: "/services/brand-identity-design",
      body: "Logos, visuals and full brand systems for individuals and businesses. Not just a logo on its own, but everything that has to work together around it.",
      points: ["Logo and identity", "Colours, type and guidelines", "Social and print assets"],
    },
    {
      tag: "Engineering",
      label: "Web development",
      href: "/services/web-development",
      body: "Websites for individuals and businesses, from one-page sites to full platform web apps, all built by hand. No templates, no page builders.",
      points: ["Next.js and React", "Landing pages to web apps", "Fast, findable, maintainable"],
    },
    {
      tag: "Mobile",
      label: "Mobile development",
      href: "/services/mobile-app-development",
      body: "Custom Android and iOS apps for productivity or business use, designed and built from the same brand system.",
      points: ["Flutter for Android and iOS", "UI/UX from wireframe to build", "Supabase or Firebase backends"],
    },
  ],
  lexa: {
    heading: "Not sure which you need?",
    body: "Lexa can explain the packages, prices and timelines in a minute.",
    cta: "Ask Lexa",
  },
};

export const workRefresh = {
  eyebrow: "01 · Work",
  heading: "Selected work",
  body: "Brands, websites and apps, designed and built for businesses in Cameroon and beyond.",
  featuredLabel: "Featured case study",
  /** The case studies on the home page, by slug. The first is the wide one. */
  picks: ["monilog", "diwa", "pikamgo", "ronixe"],
};

export const processRefresh = {
  eyebrow: "03 · Process",
  heading: "Five steps, no shortcuts",
  aside: "Each one gets its own time, because that is how it comes out right.",
};

export const aboutRefresh = {
  eyebrow: "04 · About",
  heading: "I'm Mbah Lesky. You can call me Lespa.",
  body: "A graphic designer and software engineer based in Bamenda, Cameroon. I taught myself all of it. No mentor, no bootcamp, just building things, breaking them and building again, until design and development stopped feeling like two jobs and became one.",
  stats: [
    { value: "2019", label: "first websites" },
    { value: "{count} brands", label: "in the portfolio" },
    { value: "Teacher", label: "web dev and design" },
  ],
  timelineHeading: "How I got here",
  timeline: [
    { year: "2019", title: "Building websites", body: "They worked, but I didn't like how they looked, mine or most other people's." },
    { year: "2021", title: "Graphic design", body: "Chasing better colours, fonts and structure. But the feel was still missing." },
    { year: "2022", title: "UI/UX", body: "A nice interface isn't the same as an easy one, so I learned to make it both." },
    { year: "Late 2022", title: "Flutter and mobile", body: "The same brands, now on Android and iOS. Design and code became one job." },
  ],
  roleLabels: ["By day", "By night"],
  roleHeadings: ["A part designer", "A part coder"],
  dontDoTitles: ["AI doesn't think for me", "No templates", "No rushing"],
  toolsLine: "Figma · Illustrator · Photoshop · InDesign · Affinity · Canva · HTML, CSS, JavaScript · React · Next.js · Tailwind CSS · Flutter · Firebase · Supabase",
};

export const lexaRefresh = {
  eyebrow: "Meet Lexa",
  heading: "Questions at midnight? Lexa answers for me.",
  body: "Ask about services, prices, timelines or how we'd work together. Lexa knows my work and passes you to me when you're ready, here or on WhatsApp.",
  cta: "Ask Lexa",
  sample: {
    question: "What do you need to start a brand identity?",
    answer: "Your business name, what you do and who it's for. Lespa then sends a proposal before any design starts. Want me to connect you?",
    chips: ["Yes, connect me", "See the process"],
  },
};

export const contactRefresh = {
  eyebrow: "05 · Contact",
  heading: "Let's build something that lasts.",
  body: "Have something to design or build? Tell me about it. I read every message myself.",
  availability: {
    title: "Taking new projects",
    detail: "Replies within a day",
  },
  location: "Mile III Nkwen, Bamenda, North West, Cameroon",
  formHeading: "Start a project",
  needsLabel: "What do you need?",
  needs: ["Brand identity", "Website", "Mobile app", "UI/UX design", "Not sure yet"],
  lexa: { label: "Questions first?", value: "Ask Lexa, any time" },
};

export const footerRefresh = {
  tagline: "Brands and products that feel like you, designed and built by hand in Bamenda.",
  site: [
    { label: "Work", href: "/#work" },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Process", href: "/#process" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
  credit: "Designed and built by hand",
};
