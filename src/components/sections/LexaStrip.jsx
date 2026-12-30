import Image from "next/image";
import { Sparkles } from "lucide-react";

import { Eyebrow } from "@/components/brand/Eyebrow";
import { LexaButton } from "@/components/brand/LexaButton";
import { lexaRefresh } from "@/content/copy";

/** Meet Lexa (2026 refresh): the assistant, introduced with a sample exchange (not on phones). */
export function LexaStrip() {
  const { sample } = lexaRefresh;
  return (
    <section id="lexa" className="py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-content items-center gap-12 px-6 md:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start">
          <Eyebrow>{lexaRefresh.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-balance font-heading text-4xl font-semibold tracking-[-0.015em] text-content lg:text-5xl">
            {lexaRefresh.heading}
          </h2>
          <p className="mt-6 max-w-reading text-lg leading-relaxed text-content-secondary">{lexaRefresh.body}</p>
          <LexaButton className="btn-primary mt-8 px-7 py-4 text-base">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {lexaRefresh.cta}
          </LexaButton>
        </div>

        <figure className="hidden rounded-xl bg-surface p-6 sm:block" aria-label="A sample question to Lexa">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <Image src="/global_assets/lexa_icon.png" alt="" width={40} height={40} className="rounded-md" />
            <div className="flex flex-col">
              <span className="font-heading font-semibold text-content">Lexa for Lespa</span>
              <span className="text-xs text-accent">Online now</span>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-3">
            <p className="ml-auto max-w-[80%] rounded-lg rounded-br-sm bg-forest px-4 py-3 text-sm text-[color:var(--on-forest)]">
              {sample.question}
            </p>
            <p className="max-w-[88%] rounded-lg rounded-bl-sm bg-raised px-4 py-3 text-sm leading-relaxed text-content">
              {sample.answer}
            </p>
            <div className="flex flex-wrap gap-2">
              {sample.chips.map((chip) => (
                <span key={chip} className="rounded-full border border-border-strong px-3 py-1.5 text-xs text-content-secondary">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
