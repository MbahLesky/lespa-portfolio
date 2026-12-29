import { siteUrl } from "@/lib/site";

export default function robots() {
  return {
    // Nothing to index: the form endpoint, and links that lead to an app file.
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/download/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
