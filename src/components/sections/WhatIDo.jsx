import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Eyebrow } from "@/components/brand/Eyebrow";
import { LexaButton } from "@/components/brand/LexaButton";
import { servicesRefresh } from "@/content/copy";

const IMAGES = [
  { src: "/global_assets/lespa_laptop_design.webp", alt: "A brand identity open in a design tool." },
  { src: "/global_assets/lespa_code.webp", alt: "Website code open on a laptop." },
  { src: "/global_assets/lespa_android_studio.webp", alt: "A mobile app being built in Android Studio." },
];

/**
 * Services (2026 refresh). Three cards with a short list each, then a Forest
 * band that hands undecided visitors to Lexa.
 */
export function WhatIDo() {
  const { cards, lexa } = servicesRefresh;

  return (
    <section id="what-i-do" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-content px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{servicesRefresh.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.015em] text-content lg:text-5xl">
              {servicesRefresh.heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-content-secondary">{servicesRefresh.aside}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cards.map((card, idx) => (
            <article key={card.label} className="group relative flex flex-col overflow-hidden rounded-lg bg-surface">
              <div className="relative aspect-[16/9] w-full bg-surface">
                <Image
                  src={IMAGES[idx].src}
                  alt={IMAGES[idx].alt}
                  fill
                  sizes="(min-width: 768px) 380px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <Eyebrow className="text-[0.7rem]">{card.tag}</Eyebrow>
                <h3 className="mt-3 font-heading text-2xl font-semibold text-content">
                  <Link href={card.href} className="after:absolute after:inset-0 after:content-['']">
                    {card.label}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-content-secondary">{card.body}</p>
                <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-5">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm text-content-secondary">
                      <span className="h-px w-3 bg-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent group-hover:underline">
                  See this service <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/services"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
        >
          All services, including UI/UX design <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-lg bg-forest p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-heading text-xl font-semibold text-[color:var(--on-forest)]">{lexa.heading}</p>
            <p className="mt-1 text-sm text-brand-soft">{lexa.body}</p>
          </div>
          <LexaButton className="bg-[color:var(--on-forest)] text-bone-text hover:bg-white">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {lexa.cta}
          </LexaButton>
        </div>
      </div>
    </section>
  );
}
