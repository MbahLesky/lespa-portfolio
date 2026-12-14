/**
 * Selected Work — 8 projects, copy verbatim from
 * /docs/lespa-restructure-copy.md §3.
 *
 * `accentVar` names the CSS variable holding that project's own primary brand
 * colour (defined in globals.css). Selected Work scopes it onto the card as
 * --project, so the title, link, tags and hover glow all theme to the project
 * rather than the site green. Provenance of each colour is noted inline.
 *
 * `liveUrl` is present only where a live site actually exists — per the
 * structure doc, a project with no live URL renders no link at all, not a
 * placeholder. The copy doc's project table carries no URL column, so the three
 * URLs below come from the case-study docs in /docs (Ronixe) and the project
 * records kept from the previous build (Monilog, Diwa).
 *
 * `image` is the card's mockup; `backdrop` is a second image from the same
 * project that fills the card behind everything on hover, at low opacity.
 *
 * TODO: asset needed — assets doc §3, "Updated project mockup/image … one per
 * project (6 total)". Both use the real existing Lespa project images; swap each
 * for its updated mockup when those are produced.
 */
export const projects = [
  {
    slug: "monilog",
    name: "Moniilog",
    tags: ["Brand", "Product Design", "Mobile App", "Web App"],
    subtext:
      "A personal finance app for people without reliable internet or a bank account. Works offline, no sign-up required. I designed and built it myself, brand to code.",
    // Monilog mint — docs/monilog-case-study-final.md: "Mint #2DD4BF carries movement".
    accentVar: "--project-monilog",
    liveUrl: "https://moniilog.com",
    image: "/moniilog_images/moniilog-01-cover.webp",
    imageAlt: "Moniilog on a laptop and two phones, with the brand mark on dark teal.",
    hoverImage: "/moniilog_images/moniilog-04-mobile-light.webp",
    hoverImageAlt: "Three Moniilog Android screens on a light background.",
    backdrop: "/moniilog_images/moniilog-04-mobile-light.webp",
  },
  {
    slug: "diwa",
    name: "Diwa",
    tags: ["Brand Identity", "Logo Design", "Guidelines"],
    subtext:
      "Brand identity for a solar-powered cooling company in Cameroon. Logo, colors, and a full guidelines system, built to work in one color on any surface.",
    // Diwa blue — sampled from the delivered mark, lifted to clear AA on #0E1110.
    accentVar: "--project-diwa",
    liveUrl: "https://diwa-air.com",
    image: "/diwa_images/diwa-06-brand-in-use.webp",
    imageAlt: "The Diwa mark on a delivery van, uniforms, a tote bag and a cooler.",
    hoverImage: "/diwa_images/diwa-02-before-after.webp",
    hoverImageAlt: "Three old Diwa logos beside the single new mark.",
    backdrop: "/diwa_images/diwa-02-before-after.webp",
  },
  {
    slug: "ronixe",
    name: "Ronixe",
    tags: ["Logo Redesign"],
    subtext:
      "Logo redesign for a software development company. A new wordmark and icon built around momentum, live on their site today.",
    // TODO: asset needed — assets doc §3, "per-project primary brand color (hex
    // value)". Ronixe's mark is monochrome and no brand hex is recorded in any
    // doc, so this is a warm neutral standing in until the real value arrives.
    accentVar: "--project-ronixe",
    liveUrl: "https://ronixe.com",
    image: "/ronixe_images/ronixe-01-cover.webp",
    imageAlt: "The Ronixe wordmark beside a 3D render of its orange R icon.",
    hoverImage: "/ronixe_images/ronixe-05-stationery-3d.webp",
    hoverImageAlt: "Ronixe business cards, letterhead and staff badge in 3D.",
    backdrop: "/ronixe_images/ronixe-05-stationery-3d.webp",
  },
  {
    slug: "qiroke",
    name: "Qiroke",
    tags: ["Brand Identity", "Web UI"],
    subtext:
      "Brand and web design for a tech collective I co-founded, offering five services under one identity.",
    // Qiroke aqua — sampled from the delivered icon.
    accentVar: "--project-qiroke",
    image: "/qiroke_images/qiroke-06-stationery-digital-light.webp",
    imageAlt: "Qiroke proposal, business card, badge, web page and social posts on a light background.",
    hoverImage: "/qiroke_images/qiroke-02-brand-board.webp",
    hoverImageAlt: "The Qiroke logo, colour palette and typefaces.",
    backdrop: "/qiroke_images/qiroke-02-brand-board.webp",
  },
  {
    slug: "pikamgo",
    name: "PikamGo",
    tags: ["Brand Identity", "Mobile App"],
    subtext:
      "A delivery app for tracking packages from pickup to drop-off, built under Qiroke.",
    // PikamGo International Orange — docs/pikamgo-case-study.md (#FF5900),
    // lifted slightly for AA on #0E1110.
    accentVar: "--project-pikamgo",
    image: "/pikamgo_images/pikamgo-01-cover.webp",
    imageAlt: "The PikamGo logo beside three angled phones showing the delivery app.",
    hoverImage: "/pikamgo_images/pikamgo-06-brand-in-use.webp",
    hoverImageAlt: "The PikamGo mark on t-shirts, a cap, a cup and packaging.",
    backdrop: "/pikamgo_images/pikamgo-06-brand-in-use.webp",
  },
  {
    slug: "seed",
    name: "SEED",
    tags: ["Logo Design", "Brand Identity"],
    subtext:
      "Logo redesign for a Bamenda tech start-up that grows digital skills. Two chevrons form an S, with seeds sprouting at the edges.",
    // SEED Skill Blue — sampled from the delivered mark (#4A92CE).
    accentVar: "--project-seed",
    image: "/seed_images/seed-01-cover.webp",
    imageAlt: "The SEED mark rendered in 3D on dark navy.",
    hoverImage: "/seed_images/seed-05-brand-in-use.webp",
    hoverImageAlt: "SEED business cards, a badge and the app icon in 3D.",
    backdrop: "/seed_images/seed-05-brand-in-use.webp",
  },
  {
    slug: "smiledom",
    name: "SmileDom",
    tags: ["UI/UX Design", "Mobile App"],
    subtext:
      "A preventive healthcare app in Douala. Consult a doctor, book home visits and stay healthy before illness starts.",
    // SmileDom lime — from the brand board (#BFD101).
    accentVar: "--project-smiledom",
    image: "/smiledom_images/smiledom-01-cover.webp",
    imageAlt: "The SmileDom logo beside three angled phones showing the app.",
    hoverImage: "/smiledom_images/smiledom-03-patient-journey.webp",
    hoverImageAlt: "SmileDom screens from sign-in to a doctor chat.",
    backdrop: "/smiledom_images/smiledom-03-patient-journey.webp",
  },
  {
    slug: "yisi",
    name: "Yisi",
    tags: ["Brand Identity"],
    subtext:
      "Brand identity for Yisi catering service. A wordmark built entirely from cutlery.",
    // Yisi orange — sampled from the delivered wordmark.
    accentVar: "--project-yisi",
    image: "/yisi_images/yisi_logo_orange.webp",
    imageAlt: "The Yisi wordmark, drawn from cutlery.",
    hoverImage: "/yisi_images/yisi_artboard.webp",
    hoverImageAlt: "The Yisi wordmark drawn out on its artboard.",
    backdrop: "/yisi_images/yisi_artboard.webp",
  },
];
