import { siteUrl } from "@/lib/site";

export default function robots() {
  return {
    // The form endpoint has nothing to index.
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
