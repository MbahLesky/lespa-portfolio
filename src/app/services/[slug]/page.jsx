import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LexaButton } from "@/components/brand/LexaButton";
import { JsonLd } from "@/components/shared/JsonLd";
import { LinkList } from "@/components/shared/LinkList";
import { WorkHeader } from "@/components/work/WorkHeader";
import { getCaseStudy } from "@/content/caseStudies";
import { getProduct } from "@/content/products";
import { getService, services } from "@/content/services";
import { pageMetadata, serviceJsonLd, shareImage } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const path = `/services/${service.slug}`;
  return pageMetadata({ ...service.seo, path, image: shareImage(path, `${service.name} by Lespa`) });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const work = service.work.map(getCaseStudy).filter(Boolean);
  const apps = service.products.map(getProduct).filter(Boolean);

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <WorkHeader />
      <main id="main" className="relative z-10 min-h-screen bg-gradient-dark-surface pb-28 pt-24 md:pt-28">
        <article className="mx-auto w-full max-w-content px-6 md:px-8">
          <Link href="/services" className="text-sm text-content-secondary hover:text-accent">
            All services
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h1 className="font-heading text-4xl font-semibold tracking-tight text-content sm:text-5xl">
                {service.heading}
              </h1>
              <p className="mt-5 max-w-reading text-lg leading-relaxed text-content-secondary">{service.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/#contact" className="btn btn-primary">
                  Start a project
                </Link>
                <LexaButton className="btn-secondary">Ask Lexa</LexaButton>
              </div>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-surface">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 580px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <section>
              <h2 className="font-heading text-2xl font-semibold text-content">What you get</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-content-secondary">
                    <span className="h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <div className="grid content-start gap-8">
              {service.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-heading text-2xl font-semibold text-content">{section.heading}</h2>
                  <p className="mt-3 leading-relaxed text-content-secondary">{section.body}</p>
                </section>
              ))}
            </div>
          </div>

          <section className="mt-20">
            <h2 className="font-heading text-2xl font-semibold text-content">Projects</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {work.map((study) => (
                <li key={study.slug} className="group relative">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface">
                    <Image
                      src={study.thumb}
                      alt={study.images[0].alt}
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-content group-hover:text-accent">
                    <Link href={`/work/${study.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {study.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-content-secondary">{study.heading}</p>
                </li>
              ))}
            </ul>
          </section>

          <LinkList
            heading="Apps you can download"
            links={apps.map((app) => [`${app.name}: ${app.category.toLowerCase()}`, `/products/${app.slug}`])}
          />

          <section className="mt-20 max-w-reading">
            <h2 className="font-heading text-2xl font-semibold text-content">Questions</h2>
            <dl className="mt-5 grid gap-6">
              {service.questions.map(({ q, a }) => (
                <div key={q}>
                  <dt className="font-medium text-content">{q}</dt>
                  <dd className="mt-2 leading-relaxed text-content-secondary">{a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <LinkList
            heading="Other services"
            links={services
              .filter((other) => other.slug !== service.slug)
              .map((other) => [other.name, `/services/${other.slug}`])}
          />
        </article>
      </main>
    </>
  );
}
