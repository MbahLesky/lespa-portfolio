import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { WorkHeader } from "@/components/work/WorkHeader";
import { DownloadButton } from "@/components/work/DownloadButton";
import { JsonLd } from "@/components/shared/JsonLd";
import { LinkList } from "@/components/shared/LinkList";
import { caseStudies, getCaseStudy, getNextCaseStudy } from "@/content/caseStudies";
import { products } from "@/content/products";
import { servicesForWork } from "@/content/services";
import { caseStudyJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const cover = study.images[0];
  return pageMetadata({
    ...study.seo,
    path: `/work/${study.slug}`,
    image: cover && { url: cover.src, alt: cover.alt },
  });
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const next = getNextCaseStudy(study.slug);
  const index = caseStudies.findIndex((s) => s.slug === study.slug) + 1;
  const [cover, ...rest] = study.images;

  return (
    <>
      <JsonLd data={caseStudyJsonLd(study)} />
      <WorkHeader />
      <main
        id="main"
        className="relative z-10 bg-gradient-dark-surface pb-28 pt-24 md:pt-28"
        style={{ "--project": `var(${study.accentVar})` }}
      >
        <article className="mx-auto w-full max-w-content px-6 md:px-8">
          {/* Hero */}
          <Link
            href="/work"
            className="font-mono text-xs uppercase tracking-widest text-content-secondary hover:text-project"
          >
            {"// Case study"} {String(index).padStart(2, "0")}
          </Link>
          <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-content sm:text-5xl lg:text-6xl">
            {study.name}
            <span className="mt-3 block max-w-reading text-xl font-medium leading-snug tracking-normal text-project sm:text-2xl">
              {study.heading}
            </span>
          </h1>
          <p className="mt-4 max-w-reading text-lg text-content-secondary sm:text-xl">
            {study.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded border border-project-soft bg-project-faint px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-project"
              >
                {tag}
              </span>
            ))}
          </div>

          {cover && (
            <div style={{ aspectRatio: study.aspect || "4 / 3" }} className="relative mt-10 w-full overflow-hidden rounded-xl border border-border bg-background">
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                priority
                sizes="(min-width: 1200px) 1200px, 100vw"
                className="object-contain"
              />
            </div>
          )}

          {/* Meta + summary */}
          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <dl className="grid content-start gap-4 md:col-span-4">
              {study.meta.map(([label, value]) => (
                <div key={label} className="border-b border-border pb-3">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-widest text-project">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm text-content">{value}</dd>
                </div>
              ))}
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-project hover:underline"
                >
                  {study.liveUrl.replace("https://", "")}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <div className="pt-2">
                <DownloadButton download={study.download} name={study.name} />
              </div>
            </dl>

            <div className="md:col-span-8">
              <p className="text-lg leading-relaxed text-content sm:text-xl">{study.summary}</p>
              {study.sections.map((section) => (
                <section key={section.heading} className="mt-10">
                  <h2 className="font-heading text-2xl font-semibold text-content">
                    {section.heading}
                  </h2>
                  {section.body.map((para, i) => (
                    <p key={i} className="mt-4 leading-relaxed text-content-secondary">
                      {para}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </div>

          {/* Gallery */}
          {rest.length > 0 && (
            <section aria-label={`${study.name} images`} className="mt-16 grid gap-6">
              {rest.map((image) => (
                <figure key={image.src}>
                  <div style={{ aspectRatio: study.aspect || "4 / 3" }} className="relative w-full overflow-hidden rounded-xl border border-border bg-background">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1200px) 1200px, 100vw"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="mt-2 text-sm text-content-secondary">
                    {image.alt}
                  </figcaption>
                </figure>
              ))}
            </section>
          )}

          {study.download && (
            <section className="mt-16 flex flex-col items-start gap-4 rounded-xl border border-project-soft bg-project-faint p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h2 className="font-heading text-xl font-semibold text-content">
                  High-quality images
                </h2>
                <p className="mt-1 text-sm text-content-secondary">
                  All {study.download.count} {study.name} images as one zip ({study.download.format}).
                </p>
              </div>
              <DownloadButton download={study.download} name={study.name} />
            </section>
          )}

          <LinkList
            heading="Services on this project"
            links={[
              ...servicesForWork(study.slug).map((service) => [service.name, `/services/${service.slug}`]),
              ...products
                .filter((product) => product.caseStudy === study.slug)
                .map((product) => [`Download ${product.name}`, `/products/${product.slug}`]),
            ]}
          />

          {/* Next project */}
          <Link
            href={`/work/${next.slug}`}
            className="group mt-16 flex items-center justify-between border-t border-border pt-8"
          >
            <span>
              <span className="block font-mono text-xs uppercase tracking-widest text-content-secondary">
                Next project · {index} of {caseStudies.length}
              </span>
              <span className="mt-2 block font-heading text-3xl font-semibold text-content-secondary transition-colors group-hover:text-content sm:text-4xl">
                {next.name}
              </span>
            </span>
            <ArrowRight className="h-8 w-8 text-content-secondary transition-transform group-hover:translate-x-1 group-hover:text-content" aria-hidden="true" />
          </Link>
        </article>
      </main>
    </>
  );
}
