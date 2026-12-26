import { WorkHeader } from "@/components/work/WorkHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/content/products";

export const metadata = {
  title: "Products",
  description: "Apps designed and built by Lespa, free to download.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <WorkHeader />
      <main id="main" className="relative z-10 min-h-screen bg-gradient-dark-surface pb-28 pt-24 md:pt-28">
        <div className="mx-auto w-full max-w-content px-6 md:px-8">
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-content sm:text-5xl">
            Products
          </h1>
          <p className="mt-4 max-w-reading text-content-secondary">
            Apps I design and build. Open one to see it and download it.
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
