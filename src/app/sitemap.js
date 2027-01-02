import { caseStudies } from "@/content/caseStudies";
import { getPolicy, policySlugs } from "@/content/privacy";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { siteUrl } from "@/lib/site";

/**
 * Every page, from the same lists that build them. `lastModified` is set only
 * where a real date exists (an app's release), because search engines stop
 * trusting it when every page claims to have changed today.
 */
export default function sitemap() {
  const entry = (path, extra) => ({ url: `${siteUrl}${path}`, ...extra });
  const images = (list) => list.map((src) => `${siteUrl}${src}`);

  return [
    entry("/", { images: images(["/global_assets/lespa_pic1.webp"]) }),
    entry("/services"),
    ...services.map((service) => entry(`/services/${service.slug}`)),
    entry("/work"),
    ...caseStudies.map((study) =>
      entry(`/work/${study.slug}`, { images: images(study.images.map((image) => image.src)) }),
    ),
    entry("/products"),
    ...products.map((product) =>
      entry(`/products/${product.slug}`, {
        lastModified: product.release?.date,
        images: images([product.icon, ...product.screenshots.map((shot) => shot.src)]),
      }),
    ),
    ...policySlugs.map((slug) => entry(`/products/${slug}/privacy`, { lastModified: getPolicy(slug).updated })),
  ];
}
