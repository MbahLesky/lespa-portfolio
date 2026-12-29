import Link from "next/link";

import { WorkHeader } from "@/components/work/WorkHeader";
import { products } from "@/content/products";
import { dayOf, readDownloads } from "@/lib/download-stats";
import { appDownloads } from "@/lib/downloads";
import { sourceLabel } from "@/lib/source";
import { hasPassword, isSignedIn } from "@/lib/stats-auth";
import { signInAction, signOutAction } from "./actions";

export const metadata = {
  title: "Downloads",
  robots: { index: false, follow: false },
};

const RANGES = [
  ["7", "7 days"],
  ["30", "30 days"],
  ["90", "90 days"],
  ["all", "All time"],
];

const DAY = 24 * 60 * 60 * 1000;
const number = new Intl.NumberFormat("en-GB");
const shortDay = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const month = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
const countries = new Intl.DisplayNames("en", { type: "region" });

const countryLabel = (code) => (code === "ZZ" ? "Unknown" : countries.of(code));
const downloadsWord = (n) => `${number.format(n)} ${n === 1 ? "download" : "downloads"}`;
const total = (rows) => rows.reduce((sum, row) => sum + row.count, 0);

/** Private download counts. Only someone with the password sees them. */
export default async function StatsPage({ searchParams }) {
  const query = await searchParams;
  return (
    <>
      <WorkHeader />
      <main id="main" className="relative z-10 min-h-screen bg-gradient-dark-surface pb-28 pt-24 md:pt-28">
        <div className="mx-auto w-full max-w-content px-6 md:px-8">
          {(await isSignedIn()) ? <Stats query={query} /> : <SignIn wrong={Boolean(query.wrong)} />}
        </div>
      </main>
    </>
  );
}

function SignIn({ wrong }) {
  return (
    <div className="max-w-md">
      <Title>Downloads</Title>
      {hasPassword() ? (
        <form action={signInAction} className="mt-8">
          <label htmlFor="password" className="text-sm text-content">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            aria-describedby={wrong ? "wrong" : undefined}
            className="mt-2 block w-full rounded-md border border-border-strong bg-surface px-4 py-3 text-content"
          />
          {wrong && (
            <p id="wrong" role="alert" className="mt-2 text-sm text-content">
              That password isn&apos;t right. Try again.
            </p>
          )}
          <button type="submit" className="btn btn-primary mt-6">
            Open stats
          </button>
        </form>
      ) : (
        <p className="mt-4 text-content-secondary">This page isn&apos;t set up yet.</p>
      )}
    </div>
  );
}

async function Stats({ query }) {
  const range = RANGES.some(([key]) => key === query.range) ? query.range : "30";
  const today = dayOf(new Date());
  const since = range === "all" ? "" : dayOf(new Date(Date.parse(today) - (Number(range) - 1) * DAY));

  let rows;
  try {
    rows = await readDownloads(since);
  } catch (error) {
    console.error("[stats] could not read the counts", error);
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Title>Downloads</Title>
        <form action={signOutAction}>
          <button type="submit" className="btn btn-secondary px-4 py-2 text-sm">
            Sign out
          </button>
        </form>
      </div>

      <nav aria-label="Period" className="mt-8 flex flex-wrap gap-2">
        {RANGES.map(([key, label]) => (
          <Link
            key={key}
            href={`/stats?range=${key}`}
            aria-current={key === range ? "page" : undefined}
            className={`rounded-md border px-4 py-2 text-sm ${
              key === range
                ? "border-accent bg-accent-faint font-semibold text-content"
                : "border-border-strong text-content-secondary hover:text-content"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>

      {rows ? (
        <Report rows={rows} range={range} since={since} today={today} />
      ) : (
        <p className="mt-10 text-content">The counts couldn&apos;t be loaded. Reload the page to try again.</p>
      )}
    </>
  );
}

function Report({ rows, range, since, today }) {
  const apps = products
    .filter((product) => product.release)
    .map((product) => {
      const own = rows.filter((row) => row.app === product.slug);
      const platforms = appDownloads(product);
      return {
        key: product.slug,
        label: product.name,
        count: total(own),
        // Only an app with more than one file has a split worth showing.
        note:
          platforms.length > 1
            ? platforms
                .map((d) => `${d.platform} ${number.format(total(own.filter((row) => row.platform === d.key)))}`)
                .join(", ")
            : null,
      };
    })
    .sort((a, b) => b.count - a.count);

  return (
    <>
      <p className="mt-10">
        <span className="block font-body text-6xl font-semibold text-content">{number.format(total(rows))}</span>
        <span className="mt-2 block text-content-secondary">
          {range === "all" ? "downloads since counting began" : `downloads in the last ${range} days`}
        </span>
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Panel title={range === "all" ? "By month" : "By day"} wide>
          <Trend points={range === "all" ? byMonth(rows, today) : byDay(rows, since, today)} />
        </Panel>
        <Panel title="By app" wide>
          <Bars items={apps} />
        </Panel>
        <Panel title="By country">
          <Bars items={groupBy(rows, "country", countryLabel)} />
        </Panel>
        <Panel title="Where they came from">
          <Bars items={groupBy(rows, "source", sourceLabel)} />
        </Panel>
      </div>

      <p className="mt-8 max-w-reading text-sm leading-relaxed text-content-secondary">
        One tap on a Download button is one download, so someone who downloads twice counts twice. It doesn&apos;t
        show whether the app was installed or opened. Links straight to a file aren&apos;t counted. Days follow
        Cameroon time.
      </p>
    </>
  );
}

function groupBy(rows, field, label) {
  const counts = new Map();
  for (const row of rows) counts.set(row[field], (counts.get(row[field]) ?? 0) + row.count);
  return [...counts]
    .map(([key, count]) => ({ key, label: label(key), count }))
    .sort((a, b) => b.count - a.count);
}

function byDay(rows, since, today) {
  const points = [];
  for (let time = Date.parse(since); time <= Date.parse(today); time += DAY) {
    const day = new Date(time).toISOString().slice(0, 10);
    points.push({ key: day, label: shortDay.format(time), count: total(rows.filter((row) => row.day === day)) });
  }
  return points;
}

function byMonth(rows, today) {
  const first = rows.reduce((min, row) => (row.day < min ? row.day : min), today).slice(0, 7);
  const points = [];
  for (const at = new Date(`${first}-01`); at.toISOString().slice(0, 7) <= today.slice(0, 7); at.setUTCMonth(at.getUTCMonth() + 1)) {
    const key = at.toISOString().slice(0, 7);
    points.push({ key, label: month.format(at), count: total(rows.filter((row) => row.day.startsWith(key))) });
  }
  return points;
}

function Title({ children }) {
  return <h1 className="font-heading text-4xl font-semibold tracking-tight text-content sm:text-5xl">{children}</h1>;
}

function Panel({ title, wide = false, children }) {
  return (
    <section className={`min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6 ${wide ? "lg:col-span-2" : ""}`}>
      <h2 className="font-heading text-lg font-semibold text-content">{title}</h2>
      {children}
    </section>
  );
}

/** Ranked horizontal bars, each with its number. */
function Bars({ items }) {
  if (items.length === 0) return <p className="mt-4 text-sm text-content-secondary">No downloads in this period.</p>;
  const max = Math.max(1, ...items.map((item) => item.count));
  return (
    <ul className="mt-4 grid gap-4">
      {items.map((item) => (
        <li key={item.key}>
          <div className="flex justify-between gap-4 text-sm text-content">
            <span>
              {item.label}
              {item.note && <span className="ml-2 text-content-secondary">{item.note}</span>}
            </span>
            <span className="tabular-nums">{number.format(item.count)}</span>
          </div>
          <div className="mt-2 h-2" aria-hidden="true">
            {item.count > 0 && (
              <div className="h-full min-w-1 rounded-r bg-accent" style={{ width: `${(item.count / max) * 100}%` }} />
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Columns over time. Hover for a day's number, or open the table under it. */
function Trend({ points }) {
  const max = Math.max(1, ...points.map((point) => point.count));
  return (
    <>
      <div className="mt-4 flex justify-between text-xs text-content-secondary">
        <span>Highest: {downloadsWord(Math.max(...points.map((point) => point.count)))}</span>
      </div>
      <div className="mt-2 flex h-40 items-end border-b border-border-strong" aria-hidden="true">
        {points.map((point, index) => (
          <div key={point.key} className="group relative flex h-full min-w-0 flex-1 items-end justify-center px-px hover:bg-accent-faint">
            {point.count > 0 && (
              <div className="min-h-1 w-full max-w-6 rounded-t bg-accent" style={{ height: `${(point.count / max) * 100}%` }} />
            )}
            <span
              className={`pointer-events-none absolute top-0 z-10 hidden whitespace-nowrap rounded border border-border-strong bg-raised px-2 py-1 text-xs text-content group-hover:block ${
                index < points.length / 2 ? "left-0" : "right-0"
              }`}
            >
              {point.label}: {downloadsWord(point.count)}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-content-secondary" aria-hidden="true">
        <span>{points[0].label}</span>
        {points.length > 1 && <span>{points.at(-1).label}</span>}
      </div>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-content-secondary hover:text-content">Show as a table</summary>
        <table className="mt-4 w-full max-w-sm text-left text-content">
          <thead>
            <tr className="text-content-secondary">
              <th className="py-1 font-normal">Date</th>
              <th className="py-1 text-right font-normal">Downloads</th>
            </tr>
          </thead>
          <tbody>
            {points.toReversed().map((point) => (
              <tr key={point.key} className="border-t border-border">
                <td className="py-1">{point.label}</td>
                <td className="py-1 text-right tabular-nums">{number.format(point.count)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}
