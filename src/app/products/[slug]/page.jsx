import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Feedback } from "@/components/products/Feedback";
import { ProductDetails } from "@/components/products/ProductCard";
import { JsonLd } from "@/components/shared/JsonLd";
import { LinkList } from "@/components/shared/LinkList";
import { WorkHeader } from "@/components/work/WorkHeader";
import { getPolicy } from "@/content/privacy";
import { getProduct, products } from "@/content/products";
import { servicesForProduct } from "@/content/services";
import { pageMetadata, productJsonLd, shareImage } from "@/lib/seo";

// Don't set dynamicParams to false here: publishing feedback refreshes these pages
// with revalidatePath, and Next would then answer 404 for them.
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const path = `/products/${product.slug}`;
  return pageMetadata({ ...product.seo, path, image: shareImage(path, `${product.name}: ${product.heading}`) });
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <WorkHeader />
      <main
        id="main"
        className="relative z-10 min-h-screen bg-gradient-dark-surface pb-28 pt-24 md:pt-28"
        style={{ "--project": `var(${product.accentVar})` }}
      >
        <article className="mx-auto w-full max-w-content px-6 md:px-8">
          <Link href="/products" className="text-sm text-content-secondary hover:text-project">
            All products
          </Link>
          <div className="mb-8 mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
            <Image src={product.icon} alt={`${product.name} app icon`} width={96} height={96} priority className="h-24 w-24 shrink-0" />
            <div>
              <h1 className="font-heading text-4xl font-semibold tracking-tight text-content sm:text-5xl">
                {product.name}
                <span className="mt-2 block text-xl font-medium leading-snug tracking-normal text-project sm:text-2xl">
                  {product.heading}
                </span>
              </h1>
              <p className="mt-3 max-w-reading text-content-secondary">{product.tagline}</p>
            </div>
          </div>

          <ProductDetails product={product} headingLevel="h2" />

          {getPolicy(product.slug) && (
            <Link
              href={`/products/${product.slug}/privacy`}
              className="mt-8 inline-block text-sm text-content-secondary underline underline-offset-4 hover:text-project"
            >
              Privacy policy
            </Link>
          )}

          <Feedback product={product} />

          <LinkList
            heading="More apps by Lespa"
            links={products
              .filter((other) => other.slug !== product.slug)
              .map((other) => [`${other.name}: ${other.category.toLowerCase()}`, `/products/${other.slug}`])}
          />
          <LinkList
            heading="How it was made"
            links={[
              ...(product.caseStudy ? [[`${product.name} case study`, `/work/${product.caseStudy}`]] : []),
              ...servicesForProduct(product.slug).map((service) => [service.name, `/services/${service.slug}`]),
            ]}
          />
        </article>
      </main>
    </>
  );
}
