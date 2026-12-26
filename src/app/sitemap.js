import { siteUrl } from "@/lib/site";
import { projects } from "@/content/projects";
import { caseStudies } from "@/content/caseStudies";

/**
 * Sitemap structured strictly adhering to Next.js App Router MetadataRoute.Sitemap conventions.
 *
 * Generates sitemap.xml with canonical homepage, ISO lastModified timestamp,
 * high indexing priority, weekly change frequency, and media asset endpoints for image crawlers.
 */
export default function sitemap() {
  const projectImages = projects
    .filter((project) => Boolean(project.image))
    .map((project) => `${siteUrl}${project.image}`);

  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${siteUrl}/global_assets/lespa_pic1.webp`,
        `${siteUrl}/global_assets/lespa_laptop_design.webp`,
        `${siteUrl}/global_assets/social_share.webp`,
        ...projectImages,
      ],
    },
    {
      url: `${siteUrl}/work`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/products`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...caseStudies.map((study) => ({
      url: `${siteUrl}/work/${study.slug}`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.7,
      images: study.images.map((image) => `${siteUrl}${image.src}`),
    })),
  ];
}
