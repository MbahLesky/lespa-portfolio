import Image from "next/image";

import { CornerFrame } from "@/components/brand/CornerFrame";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { EmphasizedText } from "@/components/shared/EmphasizedText";
import { about, aboutRefresh, proof } from "@/content/copy";
import { withCount } from "@/lib/portfolio";

/**
 * About (2026 refresh). The wall of text becomes: a Bone header with the photo,
 * a short bio and four facts; a four-step timeline; What I don't do; then the
 * tools as one quiet line.
 */
export function About({ content }) {
  const boundaries = content?.aboutBoundariesParagraphs?.length
    ? content.aboutBoundariesParagraphs
    : about.boundaries.paragraphs;
  const boundariesHeading = content?.aboutBoundariesHeading || about.boundaries.heading;

  return (
    <section id="about">
      <div className="bone-band border-t border-[color:var(--border)]">
        <div className="mx-auto grid w-full max-w-content items-center gap-12 px-6 py-20 md:px-8 lg:grid-cols-[400px_1fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[400px] p-4 text-forest">
            <CornerFrame size={12} />
            <div className="relative aspect-square overflow-hidden rounded-lg bg-[color:var(--dark-background)]">
              <Image
                src="/global_assets/lespa_pic2.webp"
                alt="Mbah Lesky, known as Lespa."
                fill
                sizes="(min-width: 1024px) 400px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <Eyebrow>{aboutRefresh.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-balance font-heading text-4xl font-semibold tracking-[-0.015em] text-bone-text lg:text-5xl">
              {aboutRefresh.heading}
            </h2>
            <p className="mt-6 max-w-reading text-lg leading-relaxed text-bone-muted">{aboutRefresh.body}</p>
          </div>
        </div>
        <div className="border-t border-[color:var(--border)]">
          <dl className="mx-auto grid w-full max-w-content grid-cols-2 gap-x-6 gap-y-8 px-6 py-8 md:px-8 lg:grid-cols-4">
            {proof.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="order-2 text-sm text-bone-muted">{item.label}</dt>
                <dd className="order-1 font-heading text-2xl font-semibold text-bone-text lg:text-[2rem]">
                  {withCount(item.value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto w-full max-w-content px-6 py-20 md:px-8 md:py-28">
        <h3 className="font-heading text-3xl font-semibold text-content">{aboutRefresh.timelineHeading}</h3>
        <ol className="relative mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-px bg-accent lg:block" />
          {aboutRefresh.timeline.map((item) => (
            <li key={item.year} className="relative flex flex-col gap-2">
              <span aria-hidden="true" className="h-4 w-4 rounded-full border-2 border-accent bg-background" />
              <span className="eyebrow mt-2">{item.year}</span>
              <span className="font-heading text-xl font-semibold text-content">{item.title}</span>
              <span className="text-sm leading-relaxed text-content-secondary">{item.body}</span>
            </li>
          ))}
        </ol>

        <h3 className="mt-20 font-heading text-3xl font-semibold text-content">{boundariesHeading}</h3>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {boundaries.map((paragraph, idx) => (
            <div key={paragraph.body || idx} className="border-t-2 border-accent pt-5">
              <h4 className="font-heading text-lg font-semibold text-content">
                {aboutRefresh.dontDoTitles[idx] || ""}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-content-secondary">
                <EmphasizedText text={paragraph.body} emphasis={paragraph.emphasis} />
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 border-t border-border pt-10">
          <span className="eyebrow text-content-secondary">Tools</span>
          <p className="mt-3 text-sm leading-relaxed text-content-secondary">{aboutRefresh.toolsLine}</p>
        </div>
      </div>
    </section>
  );
}
