import { siteUrl } from "@/lib/site";
import { about, socials } from "@/content/copy";
import { caseStudies } from "@/content/caseStudies";
import { products } from "@/content/products";
import { services } from "@/content/services";

/**
 * Metadata & Structured Data configuration for search engine indexing and ranking.
 */

export const siteName = "Lespa";
export const personName = "Mbah Lesky";
export const jobTitle = "Graphic Designer & Software Engineer";
export const locality = "Bamenda";
export const region = "North West Region";
export const country = "Cameroon";
export const countryCode = "CM";

/**
 * SERP Snippet targets:
 * Title length: 55-60 characters (avoids truncation on mobile and desktop).
 * Description length: ~155 characters (matches Google SERP snippet display limit).
 */
export const siteTitle = `${personName} (${siteName}) | Designer & Developer in ${country}`;

export const siteDescription = `${personName} (${siteName}) is a graphic designer & software engineer in ${locality}, ${country}, crafting distinctive brand identities, custom websites, and mobile apps.`;

const abs = (path) => `${siteUrl}${path}`;
const PERSON = { "@id": `${siteUrl}/#person` };
const ORGANIZATION = { "@id": `${siteUrl}/#organization` };

export const SHARE_SIZE = { width: 1200, height: 630 };

/** A page's own share card, drawn by the share.jpg route beside it. */
export const shareImage = (path, alt) => ({ url: `${path}/share.jpg`, ...SHARE_SIZE, type: "image/jpeg", alt });

/**
 * Title, description, canonical and share card for one page. The share cards are
 * set here because Next does not merge them: a page that leaves them out shows
 * the home page's card instead.
 */
export function pageMetadata({ title, description, path, image }) {
  const images = [image || { url: "/opengraph-image", ...SHARE_SIZE, alt: siteTitle }];
  const fullTitle = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName, locale: "en_US", url: path, title: fullTitle, description, images },
    twitter: { card: "summary_large_image", creator: "@iamlespa", title: fullTitle, description, images },
  };
}

const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes });

/** `trail` is [name, path] pairs after Home, ending on the current page. */
const breadcrumb = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...trail].map(([name, path], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: abs(path),
  })),
});

const itemList = (name, entries) => ({
  "@type": "ItemList",
  name,
  itemListElement: entries.map(([label, path], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: label,
    url: abs(path),
  })),
});

export const productsJsonLd = () =>
  graph(
    breadcrumb([["Products", "/products"]]),
    itemList("Apps by Lespa", products.map((p) => [p.name, `/products/${p.slug}`])),
  );

/** Only for an app people can get: nothing is offered before it is out. */
const releaseJsonLd = (release) => ({
  softwareVersion: release.version,
  dateModified: release.date,
  // An app with several downloads has no single size or file to state.
  ...(release.file
    ? { fileSize: release.size, downloadUrl: abs(release.file) }
    : { downloadUrl: release.downloads.map((d) => abs(d.file)) }),
  offers: { "@type": "Offer", price: 0, priceCurrency: "XAF" },
});

export const productJsonLd = (product) =>
  graph(breadcrumb([["Products", "/products"], [product.name, `/products/${product.slug}`]]), {
    "@type": "SoftwareApplication",
    "@id": `${abs(`/products/${product.slug}`)}#app`,
    name: product.name,
    description: product.description,
    url: abs(`/products/${product.slug}`),
    image: abs(product.icon),
    screenshot: product.screenshots.map((shot) => abs(shot.src)),
    applicationCategory: product.appCategory,
    operatingSystem: product.requires,
    ...(product.release ? releaseJsonLd(product.release) : {}),
    featureList: product.features,
    author: PERSON,
    publisher: ORGANIZATION,
  });

export const servicesJsonLd = () =>
  graph(
    breadcrumb([["Services", "/services"]]),
    itemList("Services by Lespa", services.map((s) => [s.name, `/services/${s.slug}`])),
  );

const serviceNode = (service) => ({
  "@type": "Service",
  "@id": `${abs(`/services/${service.slug}`)}#service`,
  name: service.name,
  serviceType: service.name,
  description: service.summary,
  url: abs(`/services/${service.slug}`),
  image: abs(service.image.src),
  provider: ORGANIZATION,
  areaServed: [{ "@type": "Country", name: country }, "Worldwide"],
});

export const serviceJsonLd = (service) =>
  graph(breadcrumb([["Services", "/services"], [service.name, `/services/${service.slug}`]]), serviceNode(service));

export const workJsonLd = () =>
  graph(
    breadcrumb([["Work", "/work"]]),
    itemList("Case studies by Lespa", caseStudies.map((c) => [c.name, `/work/${c.slug}`])),
  );

export const caseStudyJsonLd = (study) =>
  graph(breadcrumb([["Work", "/work"], [study.name, `/work/${study.slug}`]]), {
    "@type": "CreativeWork",
    "@id": `${abs(`/work/${study.slug}`)}#work`,
    name: study.name,
    headline: study.seo.title,
    description: study.seo.description,
    url: abs(`/work/${study.slug}`),
    image: study.images.map((image) => abs(image.src)),
    keywords: study.tags.join(", "),
    creator: PERSON,
    ...(study.liveUrl ? { sameAs: study.liveUrl } : {}),
  });

/** On every page: who Lespa is, the studio and the site. Other pages refer to these by @id. */
export function siteJsonLd() {
  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: personName,
    alternateName: [siteName, "iamlespa", "Lesky Mbah", "Lespa"],
    jobTitle: [
      "Graphic Designer",
      "Software Engineer",
      "Brand Identity Designer",
      "Web Developer",
      "Mobile App Developer",
    ],
    description: about.bio[0]?.body ?? siteDescription,
    url: siteUrl,
    image: `${siteUrl}/global_assets/lespa_pic1.webp`,
    address: {
      "@type": "PostalAddress",
      addressLocality: locality,
      addressRegion: region,
      addressCountry: countryCode,
    },
    knowsLanguage: ["en", "fr"],
    sameAs: socials.map((social) => social.href),
    worksFor: { "@id": `${siteUrl}/#organization` },
    knowsAbout: [
      "Brand Identity Design",
      "Logo Design",
      "Typography & Visual Systems",
      "UI/UX Design",
      "Software Engineering",
      "Full-Stack Web Development",
      "Mobile App Development",
      "Next.js",
      "React",
      "Flutter",
      "Tailwind CSS",
      "Node.js",
    ],
  };

  const organization = {
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    alternateName: ["Lespa Studio", "Lespa Digital"],
    legalName: personName,
    url: siteUrl,
    logo: `${siteUrl}/global_assets/lespa_icon_green_dark.svg`,
    image: `${siteUrl}/global_assets/lespa_pic1.webp`,
    description:
      "A digital creative studio operated by designer & developer Mbah Lesky in Bamenda, Cameroon. Creating bespoke visual identities, web applications, and mobile products.",
    priceRange: "$$",
    founder: { "@id": `${siteUrl}/#person` },
    address: {
      "@type": "PostalAddress",
      addressLocality: locality,
      addressRegion: region,
      addressCountry: countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 5.9631,
      longitude: 10.1591,
    },
    sameAs: socials.map((social) => social.href),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Creative & Engineering Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: serviceNode(service),
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: `${siteName} — ${personName}`,
    alternateName: "Lespa Portfolio",
    description: siteDescription,
    inLanguage: "en",
    publisher: { "@id": `${siteUrl}/#person` },
  };

  return graph(person, organization, website);
}

/** Home page only. */
export function homeJsonLd() {
  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profile`,
    url: siteUrl,
    name: `${personName} (${siteName}) — ${jobTitle}`,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#person` },
    mainEntity: { "@id": `${siteUrl}/#person` },
  };

  const work = itemList("Selected work", caseStudies.map((c) => [c.name, `/work/${c.slug}`]));

  // Lexa for Lespa: the AI assistant that answers questions about Lespa's work.
  const assistant = {
    "@type": "WebApplication",
    "@id": "https://ai.iamlespa.com/#lexa",
    name: "Lexa for Lespa",
    alternateName: ["Lexa", "Lexa AI", "Lespa AI assistant"],
    url: "https://ai.iamlespa.com/",
    description: `AI assistant that answers questions about ${personName} (${siteName}): projects, services, experience and how to hire.`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: ["en", "fr"],
    creator: { "@id": `${siteUrl}/#person` },
    publisher: { "@id": `${siteUrl}/#person` },
  };

  return graph(profilePage, work, assistant);
}
