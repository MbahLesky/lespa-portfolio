import Link from "next/link";
import { notFound } from "next/navigation";

import { WorkHeader } from "@/components/work/WorkHeader";
import { contact } from "@/content/copy";
import { getPolicy, policySlugs } from "@/content/privacy";
import { getProduct } from "@/content/products";
import { pageMetadata, shareImage } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return policySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product || !getPolicy(slug)) return {};
  return pageMetadata({
    title: `${product.name} privacy policy`,
    description: `What ${product.name} keeps on your phone, what it sends over the internet, and how to delete your data.`,
    path: `/products/${slug}/privacy`,
    image: shareImage(`/products/${slug}`, `${product.name}: ${product.heading}`),
  });
}

export default async function PrivacyPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  const policy = getPolicy(slug);
  if (!product || !policy) notFound();
  const { email } = contact.direct;

  return (
    <>
      <WorkHeader />
      <main
        id="main"
        className="relative z-10 min-h-screen bg-gradient-dark-surface pb-28 pt-24 md:pt-28"
        style={{ "--project": `var(${product.accentVar})` }}
      >
        <article className="mx-auto w-full max-w-content px-6 md:px-8">
          <Link href={`/products/${slug}`} className="text-sm text-content-secondary hover:text-project">
            Back to {product.name}
          </Link>
          <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight text-content sm:text-5xl">
            {product.name} privacy policy
          </h1>
          <p className="mt-4 text-sm text-content-secondary">
            Last updated{" "}
            <time dateTime={policy.updated}>
              {new Date(policy.updated).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}
            </time>
          </p>
          <p className="mt-6 max-w-reading text-content-secondary">
            {product.name} is made by Lesky. Questions? Write to{" "}
            <a href={`mailto:${email}`} className="text-project underline underline-offset-4">
              {email}
            </a>
            .
          </p>
          {policy.sections.map(([heading, text]) => (
            <section key={heading} className="mt-10 max-w-reading">
              <h2 className="font-heading text-xl font-semibold text-content">{heading}</h2>
              <p className="mt-3 leading-relaxed text-content-secondary">{text}</p>
            </section>
          ))}
        </article>
      </main>
    </>
  );
}
