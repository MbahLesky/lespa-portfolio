"use client";

import { useState } from "react";
import Image from "next/image";

import { Eyebrow } from "@/components/brand/Eyebrow";
import { RootsMark } from "@/components/brand/RootsMark";
import { ChatExchange } from "@/components/shared/ChatExchange";
import { EmphasizedText } from "@/components/shared/EmphasizedText";
import { process as processCopy, processRefresh } from "@/content/copy";

const STEP_IMAGES = [
  null, // Reach out shows the chat instead
  { src: "/global_assets/lespa_researching.webp", alt: "Lespa researching at a laptop." },
  { src: "/monilog_images/monilog_sketch.webp", alt: "Hand sketches of app screens." },
  { src: "/global_assets/lespa_android_studio.webp", alt: "An app being built in Android Studio." },
  { src: "/monilog_images/lespa_monilog_web.webp", alt: "A finished website shown on a laptop." },
];

/** "Define/Sketch" reads better as "Define and sketch" in a heading. */
const tidy = (title) => title.replace("/", " and ").replace(/ (\w)/g, (m) => m.toLowerCase()).replace(/^./, (c) => c.toUpperCase());

/**
 * Process (2026 refresh). Five numbered steps in a row; picking one shows it in
 * the panel below. Every step's text is in the page (the panel is a tabpanel),
 * so nothing waits for an animation. Closes on a Bone band with the Roots mark.
 */
export function Process({ content }) {
  const [active, setActive] = useState(0);
  const steps = content?.processSteps?.length ? content.processSteps : processCopy.steps;
  const exchange = content?.reachOutExchange?.messages?.length ? content.reachOutExchange : processCopy.reachOutExchange;
  const closingBody = content?.processClosingBody || processCopy.closing.body;
  const closingEmphasis = content?.processClosingEmphasis || processCopy.closing.emphasis;
  const step = steps[active] || steps[0];
  const image = STEP_IMAGES[active];

  return (
    <section id="process">
      <div className="mx-auto w-full max-w-content px-6 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{processRefresh.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.015em] text-content lg:text-5xl">
              {processRefresh.heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-content-secondary">{processRefresh.aside}</p>
        </div>

        <div role="tablist" aria-label="Process steps" className="relative mt-12 grid grid-cols-5 gap-2 sm:gap-6">
          <span aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-border-strong sm:block" />
          {steps.map((s, idx) => {
            const selected = idx === active;
            return (
              <button
                key={s.title || idx}
                type="button"
                role="tab"
                id={`step-tab-${idx}`}
                aria-selected={selected}
                aria-controls="step-panel"
                onClick={() => setActive(idx)}
                className="group relative flex flex-col items-start gap-3 text-left"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-md border font-heading text-base font-semibold transition-colors duration-fast ${
                    selected
                      ? "border-action bg-action text-action-fg"
                      : "border-border-strong bg-surface text-content group-hover:border-accent"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={`hidden font-heading text-lg font-semibold sm:block ${
                    selected ? "text-content" : "text-content-secondary group-hover:text-content"
                  }`}
                >
                  {tidy(s.title)}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="step-panel"
          role="tabpanel"
          aria-labelledby={`step-tab-${active}`}
          className="mt-10 grid gap-6 lg:grid-cols-2"
        >
          <div className="flex flex-col justify-center rounded-lg bg-surface p-6 sm:p-10">
            <span className="eyebrow">Step {String(active + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 font-heading text-3xl font-semibold text-content">{tidy(step.title)}</h3>
            <p className="mt-4 text-lg leading-relaxed text-content-secondary">
              <EmphasizedText text={step.body} emphasis={step.emphasis} />
            </p>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-lg bg-surface lg:min-h-[380px]">
            {image ? (
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            ) : (
              <ChatExchange
                exchange={exchange}
                label="A sample first message to Lespa."
                className="absolute inset-0"
                contentClassName="p-4"
              />
            )}
          </div>
        </div>
      </div>

      <div className="bone-band">
        <div className="mx-auto flex w-full max-w-content flex-col items-start gap-6 px-6 py-14 sm:flex-row sm:items-center sm:gap-10 md:px-8">
          <RootsMark className="h-16 w-16 shrink-0" />
          <p className="max-w-3xl font-heading text-xl leading-snug text-bone-text sm:text-2xl">
            <EmphasizedText text={closingBody} emphasis={closingEmphasis} />
          </p>
        </div>
      </div>
    </section>
  );
}
