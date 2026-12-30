import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/brand/Eyebrow";
import { servicesRefresh } from "@/content/copy";

/**
 * Services (2026 refresh). Three short cards; each service page has the
 * detail.
 */
export function WhatIDo() {
  const { cards } = servicesRefresh;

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
          {cards.map((card) => (
            <article key={card.label} className="group relative flex flex-col overflow-hidden rounded-lg bg-surface">
              <div className="flex flex-1 flex-col p-6">
                <Eyebrow className="text-[0.7rem]">{card.tag}</Eyebrow>
                <h3 className="mt-3 font-heading text-2xl font-semibold text-content">
                  <Link href={card.href} className="after:absolute after:inset-0 after:content-['']">
                    {card.label}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-content-secondary">{card.body}</p>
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
      </div>
    </section>
  );
}
