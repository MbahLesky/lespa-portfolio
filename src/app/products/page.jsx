import { WorkHeader } from "@/components/work/WorkHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { JsonLd } from "@/components/shared/JsonLd";
import { products } from "@/content/products";
import { pageMetadata, productsJsonLd, shareImage } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Free Android Apps: Music, Money, Contacts",
  description:
    "Free Android apps designed and built by Lespa in Cameroon: an offline music player, a Mobile Money expense tracker, a keep in touch app and a quote maker.",
  path: "/products",
  image: shareImage("/products", "Apps by Lespa"),
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={productsJsonLd()} />
      <WorkHeader />
      <main id="main" className="relative z-10 min-h-screen bg-gradient-dark-surface pb-28 pt-24 md:pt-28">
        <div className="mx-auto w-full max-w-content px-6 md:px-8">
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-content sm:text-5xl">
            Products
          </h1>
          <p className="mt-4 max-w-reading text-content-secondary">
            Free apps I design and build. Open one to see it and download it.
          </p>
          <div className="mt-12 grid gap-6">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
