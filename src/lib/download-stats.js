import "server-only";
import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "@/sanity/client";

/**
 * Download counts, kept in the site's Sanity project.
 *
 * One small document per day, app, platform, country and source, holding only a
 * count: nothing about the person. The dot in each _id keeps the documents out
 * of Sanity's public API, so only this server's token can read them.
 */
const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "raw",
  token: process.env.SANITY_API_WRITE_TOKEN,
});

const TYPE = "downloadCount";

// Test downloads on preview sites are kept apart from the real ones.
const site = process.env.VERCEL_ENV === "production" ? "live" : "test";

const dayFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Douala" });

/** A date as YYYY-MM-DD in Cameroon. */
export const dayOf = (date) => dayFormat.format(date);

export async function recordDownload({ app, platform, country, source }) {
  const day = dayOf(new Date());
  const _id = `downloads.${site}.${day}.${app}.${platform}.${country}.${source}`;
  await client
    .transaction()
    .createIfNotExists({ _id, _type: TYPE, site, day, app, platform, country, source, count: 0 })
    .patch(_id, (patch) => patch.inc({ count: 1 }))
    .commit({ visibility: "async" });
}

/** Every count from `since` (YYYY-MM-DD) on, or all of them. */
export const readDownloads = (since = "") =>
  client.fetch(
    `*[_type == $type && site == $site && day >= $since]{day, app, platform, country, source, count}`,
    { type: TYPE, site, since },
    { cache: "no-store" },
  );
