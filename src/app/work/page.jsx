import Image from "next/image";
import Link from "next/link";

import { WorkHeader } from "@/components/work/WorkHeader";
import { DownloadButton } from "@/components/work/DownloadButton";
import { JsonLd } from "@/components/shared/JsonLd";
import { caseStudies } from "@/content/caseStudies";
import { pageMetadata, workJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Logo, Branding & App Design Case Studies",
  description:
    "Case studies by Lespa in Cameroon: logo redesigns, brand identities, websites and app UI/UX, with the problem, the decisions and what shipped.",
  path: "/work",
});

export default function WorkIndex() {
  return (
    <>
      <JsonLd data={workJsonLd()} />
      <WorkHeader />
      <main id="main" className="relative z-10 bg-gradient-dark-surface pb-28 pt-24 md:pt-28">
        <div className="mx-auto w-full max-w-content px-6 md:px-8">
          <span className="font-mono text-xs uppercase tracking-widest text-accent">
            {"// Work"}
          </span>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-content sm:text-5xl">
            Case studies
          </h1>
          <p className="mt-4 max-w-reading text-content-secondary">
            The problem, the decisions and what shipped, for each project.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                style={{ "--project": `var(${study.accentVar})` }}
                className="project-card group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface"
              >
                <div className="p-3 pb-0">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-background">
                  <Image
                    src={study.thumb || study.images[0].src}
                    alt={study.images[0].alt}
                    fill
                    sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-2xl font-semibold text-content">{study.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-content-secondary">{study.tagline}</p>
                  <span className="mt-4 inline-block font-mono text-xs uppercase tracking-wider text-project">
                    View case study →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <section id="downloads" className="mt-24 scroll-mt-28">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              {"// Downloads"}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-content sm:text-4xl">
              High-quality images
            </h2>
            <p className="mt-4 max-w-reading text-content-secondary">
              Every project&apos;s image set at full resolution (PNG, 2400×1800), one zip per
              project. The brands shown belong to their clients.
            </p>
            <ul className="mt-8 divide-y divide-white/5 border-y border-border">
              {caseStudies
                .filter((study) => study.download)
                .map((study) => (
                  <li
                    key={study.slug}
                    style={{ "--project": `var(${study.accentVar})` }}
                    className="flex flex-wrap items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <Link
                        href={`/work/${study.slug}`}
                        className="font-heading text-lg font-semibold text-content hover:text-project"
                      >
                        {study.name}
                      </Link>
                      <p className="text-sm text-content-secondary">
                        {study.download.count} images
                      </p>
                    </div>
                    <DownloadButton download={study.download} name={study.name} compact />
                  </li>
                ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
