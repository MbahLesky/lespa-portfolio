import { getProduct, products } from "@/content/products";
import { shareCard } from "@/lib/shareCard";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function GET(_request, { params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  return shareCard({
    title: product.name,
    subtitle: product.heading,
    accentVar: product.accentVar,
    icon: product.icon,
    // Screenshots with their own width are of a computer, not a phone.
    phones: product.screenshots.filter((shot) => !shot.width).map((shot) => shot.src),
  });
}
