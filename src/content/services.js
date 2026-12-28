/**
 * The services at /services/[slug], one page per service so each can be found
 * in search on its own.
 *
 * `seo` is what search engines show. `heading` is the visible H1, so it carries
 * the main phrase people search for. `work` lists case study slugs and
 * `products` lists app slugs; those pages link back here from the same lists.
 *
 * Only facts Lespa has confirmed belong here. Prices are left to Lexa.
 */
export const services = [
  {
    slug: "brand-identity-design",
    name: "Brand identity and logo design",
    tag: "Branding",
    heading: "Brand identity and logo design",
    seo: {
      title: "Logo & Brand Identity Design in Cameroon",
      description:
        "Logo design, logo redesign and full brand identity by Lespa, a graphic designer in Bamenda, Cameroon. Drawn by hand, with guidelines. Clients worldwide.",
    },
    summary:
      "Logos, visuals and full brand systems for individuals and businesses in Cameroon and beyond. Not just a logo on its own, but everything that has to work together around it.",
    image: { src: "/global_assets/lespa_laptop_design.webp", alt: "A brand identity open in a design tool." },
    includes: [
      "A new logo, or a redesign of the one you have",
      "Icon, wordmark and full logo, for light and dark backgrounds",
      "Colours and typography",
      "Brand guidelines your team and printers can follow",
      "Flyers, business cards, brochures and social media graphics",
      "Vector and print-ready files",
    ],
    sections: [
      {
        heading: "Made for where your brand lives",
        body: "A logo has to work on a WhatsApp profile picture, a flyer, a uniform and a van. I test it small, in one colour and on real items before you get it.",
      },
      {
        heading: "Drawn by hand",
        body: "No templates and no AI logos. I research who you're talking to and what's already out there, sketch concepts, then draw the one we agree on.",
      },
    ],
    work: ["diwa", "yisi", "ronixe", "seed", "qiroke", "pikamgo", "lespa"],
    products: [],
    questions: [
      {
        q: "Can you redesign a logo I already have?",
        a: "Yes. Diwa, Ronixe and SEED were all redesigns. I look at what the old logo does well and what gets in its way, then draw one that fixes it.",
      },
      {
        q: "Who owns the files?",
        a: "You do. You get the final logo files and the source files.",
      },
    ],
  },
  {
    slug: "web-development",
    name: "Web design and development",
    tag: "Engineering",
    heading: "Web design and development",
    seo: {
      title: "Web Design & Development in Cameroon",
      description:
        "Websites and web apps designed and coded by hand in Next.js and React by Lespa, a web developer in Bamenda, Cameroon. No templates. Clients worldwide.",
    },
    summary:
      "Websites for individuals and businesses, from one-page sites to full platform web apps. I design them and code them by hand, with no templates and no page builders.",
    image: { src: "/global_assets/lespa_code.webp", alt: "Website code open on a laptop." },
    includes: [
      "Business websites, landing pages and portfolios",
      "Web apps with accounts, dashboards and data",
      "Design in Figma before any code",
      "Next.js, React and Tailwind CSS",
      "Firebase or Supabase for the database and sign-in",
      "Pages that load fast and can be found in search",
    ],
    sections: [
      {
        heading: "One person, design and code",
        body: "The person who designs your site also builds it, so what you approve is what goes live. You talk to me directly from the first message to launch.",
      },
      {
        heading: "Built for how people browse here",
        body: "Many visitors come from a phone on mobile data. I keep pages light, and a form can open WhatsApp with the message ready, as it does on the Yisi site.",
      },
    ],
    work: ["yisi", "monilog", "qiroke", "lespa"],
    products: ["moniilog"],
    questions: [
      {
        q: "How much does a website cost?",
        a: "It depends on the number of pages and what the site has to do. Tell me about it and I'll send a proposal before any work starts, or ask Lexa about packages and prices.",
      },
      {
        q: "Do you work with clients outside Cameroon?",
        a: "Yes. I'm based in Bamenda and work with clients anywhere, online.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile app development",
    tag: "Mobile",
    heading: "Mobile app development",
    seo: {
      title: "Mobile App Development in Cameroon | Flutter",
      description:
        "Custom Android and iOS apps designed and built with Flutter by Lespa, an app developer in Bamenda, Cameroon. See apps you can download today.",
    },
    summary:
      "Custom Android and iOS apps for productivity or business use, designed and built from the same brand system.",
    image: { src: "/global_assets/lespa_android_studio.webp", alt: "A mobile app being built in Android Studio." },
    includes: [
      "Flutter apps for Android and iOS",
      "UI/UX from wireframe to finished screens",
      "Apps that keep working without internet",
      "Supabase or Firebase backends",
      "Notifications, home screen widgets and backups",
      "App icon and brand to match",
    ],
    sections: [
      {
        heading: "Apps you can try first",
        body: "I publish my own Android apps, so you can install one and judge the work on your own phone before you message me.",
      },
      {
        heading: "Offline first",
        body: "Connections drop and data costs money. Moniilog saves everything on the phone and syncs when you connect. Your app can work the same way.",
      },
    ],
    work: ["monilog"],
    products: ["moniilog", "zivybb", "contact-daily", "quoteify", "njangi-hub"],
    questions: [
      {
        q: "Do you build for both Android and iPhone?",
        a: "Yes. I use Flutter, so one codebase covers Android and iOS.",
      },
      {
        q: "Can you design the app as well?",
        a: "Yes. I do the brand, the screens and the code, or only the part you need.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX design",
    tag: "Product design",
    heading: "UI/UX design for apps and websites",
    seo: {
      title: "UI/UX Design for Apps & Websites, Cameroon",
      description:
        "UI/UX design in Figma for mobile apps and websites by Lespa, a designer in Bamenda, Cameroon who also writes the code. User flows, wireframes and screens.",
    },
    summary:
      "User flows, wireframes and finished screens in Figma for mobile apps and websites. A nice interface isn't the same as an easy one, so I design for both.",
    image: { src: "/work/smiledom/smiledom-03-patient-journey.webp", alt: "SmileDom patient screens from home to a doctor chat." },
    includes: [
      "User flows and screen structure",
      "Wireframes and finished screens in Figma",
      "Light and dark themes",
      "Colours, type and components your developers can reuse",
      "Your Figma file, ready to build from",
      "The build too, if you need it",
    ],
    sections: [
      {
        heading: "Designed by someone who builds",
        body: "I write code as well, so the screens I hand over can be built as drawn, on the devices your users have.",
      },
      {
        heading: "Easy for people who don't use many apps",
        body: "SmileDom had to work for patients, doctors and admins in one app. Clear structure and few choices per screen matter more than decoration.",
      },
    ],
    work: ["smiledom", "pikamgo", "monilog", "qiroke"],
    products: [],
    questions: [
      {
        q: "Can you work with my own developers?",
        a: "Yes. On PikamGo I designed everything the user sees, and another developer built it.",
      },
      {
        q: "Which tool do you use?",
        a: "Figma. You get full access to the file.",
      },
    ],
  },
];

export const servicesPage = {
  heading: "Design and development services",
  seo: {
    title: "Design, Web & App Services in Cameroon",
    description:
      "Logo and brand identity, web development, mobile apps and UI/UX design by Lespa in Bamenda, Cameroon. One person from first sketch to launch.",
  },
  body: "Each service can stand alone, or I can take your project from the first logo sketch to the app in the store.",
};

export const getService = (slug) => services.find((service) => service.slug === slug) || null;
export const servicesForWork = (slug) => services.filter((service) => service.work.includes(slug));
export const servicesForProduct = (slug) => services.filter((service) => service.products.includes(slug));
