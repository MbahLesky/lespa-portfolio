import Image from "next/image";

import { CornerFrame } from "@/components/brand/CornerFrame";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { intro, introRefresh } from "@/content/copy";

/**
 * Intro (2026 refresh). The locked intro copy, split so its last sentence
 * becomes the call to action it already is.
 */
export function Intro({ content }) {
  const body = content?.introBody || intro.body;
  const split = body.lastIndexOf(". ");
  const lead = split > 0 ? body.slice(0, split + 1) : body;
  const close = split > 0 ? body.slice(split + 2) : "";

  return (
    <section id="intro" className="py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-content items-center gap-12 px-6 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="flex flex-col items-start">
          <Eyebrow>{introRefresh.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.015em] text-content lg:text-5xl">
            {introRefresh.heading}
          </h2>
          <p className="mt-6 max-w-reading text-lg leading-relaxed text-content-secondary">{lead}</p>
          {close ? <p className="mt-6 text-lg text-accent">{close}</p> : null}
        </div>

        <div className="relative p-4 text-accent">
          <CornerFrame size={12} />
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-lg bg-surface">
            <Image
              src="/global_assets/lespa_laptop_design.webp"
              alt="A laptop with a brand design open in a design tool."
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-contain p-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
