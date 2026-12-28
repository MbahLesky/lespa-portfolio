import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/shared/JsonLd";
import { WorkHeader } from "@/components/work/WorkHeader";
import { services, servicesPage } from "@/content/services";
import { pageMetadata, servicesJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ ...servicesPage.seo, path: "/services" });

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd()} />
      <WorkHeader />
      <main id="main" className="relative z-10 min-h-screen bg-gradient-dark-surface pb-28 pt-24 md:pt-28">
        <div className="mx-auto w-full max-w-content px-6 md:px-8">
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-content sm:text-5xl">
            {servicesPage.heading}
          </h1>
          <p className="mt-4 max-w-reading text-content-secondary">{servicesPage.body}</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <article key={service.slug} className="group relative flex flex-col overflow-hidden rounded-lg bg-surface">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(min-width: 640px) 580px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-2xl font-semibold text-content group-hover:text-accent">
                    <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {service.name}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-content-secondary">{service.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
