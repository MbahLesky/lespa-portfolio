import { Stars } from "@/components/products/Stars";
import { getProduct } from "@/content/products";
import { readAllFeedback } from "@/lib/feedback";
import { PrivatePage } from "../PrivatePage";
import { moderateAction } from "./actions";

export const metadata = {
  title: "Feedback",
  robots: { index: false, follow: false },
};

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Douala" });

/** Every rating and comment people sent, and the buttons to show them on the app's page. */
export default async function FeedbackPage({ searchParams }) {
  const query = await searchParams;
  return (
    <PrivatePage title="Feedback" path="/stats/feedback" wrong={Boolean(query.wrong)}>
      <Entries failed={Boolean(query.failed)} />
    </PrivatePage>
  );
}

async function Entries({ failed }) {
  let entries;
  try {
    entries = await readAllFeedback();
  } catch (error) {
    console.error("[feedback] could not read the feedback", error);
    return <p className="mt-10 text-content">The feedback couldn&apos;t be loaded. Reload the page to try again.</p>;
  }

  return (
    <>
      {failed && (
        <p role="alert" className="mt-6 text-content">
          That change wasn&apos;t saved. Try again.
        </p>
      )}
      {entries.length === 0 ? (
        <p className="mt-10 text-content-secondary">No feedback yet. Share an app&apos;s page to ask for some.</p>
      ) : (
        <>
          <Averages entries={entries} />
          <ul className="mt-10 grid gap-4">
            {entries.map((entry) => (
              <Entry key={entry.id} entry={entry} />
            ))}
          </ul>
        </>
      )}
    </>
  );
}

const appName = (slug) => getProduct(slug)?.name ?? slug;

function Averages({ entries }) {
  const apps = Map.groupBy(entries, (entry) => entry.app);
  return (
    <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
      {[...apps].map(([slug, own]) => (
        <div key={slug}>
          <dt className="text-sm text-content-secondary">{appName(slug)}</dt>
          <dd className="mt-1 text-2xl font-semibold text-content">
            {(own.reduce((sum, entry) => sum + entry.rating, 0) / own.length).toFixed(1)}
            <span className="ml-2 text-sm font-normal text-content-secondary">
              {own.length === 1 ? "1 rating" : `${own.length} ratings`}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Entry({ entry }) {
  const product = getProduct(entry.app);
  const state = entry.isPrivate ? "Private, at their request" : entry.published ? "On the site" : "Not on the site";
  return (
    <li
      style={product && { "--project": `var(${product.accentVar})` }}
      className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="font-heading text-lg font-semibold text-content">
          {appName(entry.app)} {entry.version}
        </h2>
        <Stars rating={entry.rating} />
      </div>
      {entry.comment && <p className="mt-3 whitespace-pre-line break-words leading-relaxed text-content">{entry.comment}</p>}
      <p className="mt-3 break-words text-sm text-content-secondary">
        {entry.name || "No name"}
        {entry.contact && ` · ${entry.contact}`} · {date.format(new Date(entry.sentAt))}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm">
        <span className="text-content">{state}</span>
        {!entry.isPrivate && (
          <Moderate id={entry.id} change={entry.published ? "hide" : "publish"} className="btn btn-secondary px-4 py-2 text-sm">
            {entry.published ? "Take off the site" : "Show on the site"}
          </Moderate>
        )}
        <details>
          <summary className="cursor-pointer text-content-secondary hover:text-content">Delete</summary>
          <Moderate id={entry.id} change="delete" className="btn btn-secondary mt-3 px-4 py-2 text-sm">
            Delete for good
          </Moderate>
        </details>
      </div>
    </li>
  );
}

function Moderate({ id, change, className, children }) {
  return (
    <form action={moderateAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="change" value={change} />
      <button type="submit" className={className}>
        {children}
      </button>
    </form>
  );
}
