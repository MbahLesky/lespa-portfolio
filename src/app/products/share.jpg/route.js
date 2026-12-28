import { products } from "@/content/products";
import { shareCard } from "@/lib/shareCard";

export const dynamic = "force-static";

export function GET() {
  return shareCard({
    title: "Apps by Lespa",
    subtitle: "Free apps, designed and built by hand",
    icons: products.slice(0, 9).map((product) => product.icon),
  });
}
