import { FeedbackForm } from "@/components/products/FeedbackForm";
import { Stars } from "@/components/products/Stars";
import { readPublishedFeedback } from "@/lib/feedback";

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Africa/Douala" });

/** The feedback Lespa chose to show, and the form to send more. */
export async function Feedback({ product }) {
  let published = [];
  try {
    published = await readPublishedFeedback(product.slug);
  } catch (error) {
    console.error("[feedback] could not read published feedback", error);
  }

  return (
    <section id="feedback" className="mt-16 max-w-3xl scroll-mt-28">
      {published.length > 0 && (
        <>
          <h2 className="font-heading text-xl font-semibold text-content">What people say</h2>
          <ul className="mb-12 mt-4 divide-y divide-border">
            {published.map((entry) => (
              <li key={entry.id} className="py-5">
                <Stars rating={entry.rating} />
                {entry.comment && (
                  <p className="mt-2 whitespace-pre-line break-words leading-relaxed text-content">{entry.comment}</p>
                )}
                <p className="mt-2 text-sm text-content-secondary">
                  {entry.name && `${entry.name}, `}
                  <time dateTime={entry.sentAt}>{date.format(new Date(entry.sentAt))}</time>
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="rounded-xl bg-surface p-6 sm:p-8">
        <h2 className="font-heading text-xl font-semibold text-content">Rate {product.name}</h2>
        <FeedbackForm app={product.slug} appName={product.name} />
      </div>
    </section>
  );
}
