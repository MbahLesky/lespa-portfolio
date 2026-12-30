import { Eyebrow } from "@/components/brand/Eyebrow";
import { EmphasizedText } from "@/components/shared/EmphasizedText";
import { process as processCopy, processRefresh } from "@/content/copy";

/** "Define/Sketch" reads better as "Define and sketch" in a heading. */
const tidy = (title) => title.replace("/", " and ").replace(/ (\w)/g, (m) => m.toLowerCase()).replace(/^./, (c) => c.toUpperCase());

/**
 * Process (2026 refresh). Five numbered steps, all readable at once: a row on
 * wide screens, a list on small ones. Nothing to click.
 */
export function Process({ content }) {
  const steps = content?.processSteps?.length ? content.processSteps : processCopy.steps;

  return (
    <section id="process" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-content px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{processRefresh.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.015em] text-content lg:text-5xl">
              {processRefresh.heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-content-secondary">{processRefresh.aside}</p>
        </div>

        <ol className="mt-12 grid gap-8 lg:grid-cols-5 lg:gap-6">
          {steps.map((step, idx) => (
            <li key={step.title || idx} className="flex gap-5 lg:flex-col">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border-strong bg-surface font-heading text-base font-semibold text-accent"
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-content">{tidy(step.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                  <EmphasizedText text={step.body} emphasis={step.emphasis} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
