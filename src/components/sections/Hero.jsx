import Image from "next/image";

import { CornerFrame } from "@/components/brand/CornerFrame";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { heroRefresh, proof } from "@/content/copy";
import { withCount } from "@/lib/portfolio";
import { urlForImage } from "@/sanity/image";

/**
 * Hero (2026 refresh).
 *
 * Leads with the offer, then two actions: Start a project and WhatsApp. No
 * typewriter and no entrance animation: the headline is on screen at first
 * paint, which is also the page's largest paint.
 *
 * Below it, the proof strip: four short facts a visitor can scan in a second.
 */
export function Hero({ content }) {
  const subtext = heroRefresh.subtext;
  const heroImageSrc = content?.heroImage
    ? urlForImage(content.heroImage)?.width(840).height(1050).fit("crop").url() ||
      content.heroImage.asset?.url ||
      "/global_assets/lespa_pic3.webp"
    : "/global_assets/lespa_pic3.webp";
  const heroImageAlt = content?.heroImage?.alt || "Mbah Lesky, known as Lespa, in a hat and a patterned vest.";
  const { primary, secondary } = heroRefresh.ctas;

  return (
    <section id="hero" className="relative pt-32 lg:pt-40">
      <div className="mx-auto w-full max-w-content px-6 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div className="flex flex-col items-start">
            <Eyebrow>{heroRefresh.eyebrow}</Eyebrow>

            <h1 className="mt-6 font-heading font-semibold leading-[1.02] tracking-[-0.02em] text-content text-[2.6rem] sm:text-6xl lg:text-[5.25rem]">
              {heroRefresh.headline.map((part) =>
                part.accent ? (
                  <span key={part.text} className="text-accent">
                    {part.text}
                  </span>
                ) : (
                  part.text
                ),
              )}
              <span className="sr-only"> Mbah Lesky, graphic designer and software engineer in Bamenda, Cameroon.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-content-secondary sm:text-xl">{subtext}</p>

            <ul className="mt-8 flex flex-wrap gap-2" aria-label="What I do">
              {heroRefresh.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-content-secondary"
                >
                  {skill}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href={primary.href} className="btn btn-primary px-5 py-4 text-base sm:px-7">
                {primary.label}
              </a>
              <a
                href={secondary.href}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary px-5 py-4 text-base sm:px-7"
              >
                {secondary.label}
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[400px] p-4 text-accent lg:mx-0 lg:justify-self-end">
            <CornerFrame size={16} />
            <div className="relative overflow-hidden rounded-lg bg-surface">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={heroImageSrc}
                  alt={heroImageAlt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 400px, 90vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-scrim-up p-5 pt-16">
                <div className="flex flex-col">
                  <span className="font-heading text-lg font-semibold text-content">{heroRefresh.badge.name}</span>
                  <span className="text-sm text-content-secondary">{heroRefresh.badge.role}</span>
                </div>
                <Image
                  src="/global_assets/lespa_icon_green_dark.svg"
                  alt=""
                  width={28}
                  height={28}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 border-y border-border lg:mt-28">
        <dl className="mx-auto grid w-full max-w-content grid-cols-2 gap-x-6 gap-y-8 px-6 py-8 md:px-8 lg:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <dt className="sr-only">{item.label}</dt>
              <dd className="font-heading text-2xl font-semibold text-content lg:text-[2rem]">{withCount(item.value)}</dd>
              <dd className="text-sm text-content-secondary">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
