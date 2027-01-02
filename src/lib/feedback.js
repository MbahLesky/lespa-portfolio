import "server-only";
import { randomUUID } from "node:crypto";
import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "@/sanity/client";

/**
 * Ratings and comments on the apps, kept in the site's Sanity project.
 *
 * As with the download counts, the dot in each _id keeps the documents out of
 * Sanity's public API. Nothing shows on the site until Lespa publishes it at
 * /stats/feedback, and the sender's contact never does.
 */
const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "raw",
  token: process.env.SANITY_API_WRITE_TOKEN,
});

const TYPE = "appFeedback";

// Feedback sent on preview sites is kept apart from the real ones.
const site = process.env.VERCEL_ENV === "production" ? "live" : "test";
const prefix = `feedback.${site}.`;

export const saveFeedback = (entry) =>
  client.create({
    ...entry,
    _id: `${prefix}${randomUUID()}`,
    _type: TYPE,
    site,
    published: false,
    sentAt: new Date().toISOString(),
  });

/** What an app's page may show. Leaves out the contact and everything unpublished. */
export const readPublishedFeedback = (app) =>
  client.fetch(
    `*[_type == $type && site == $site && app == $app && published && !isPrivate]
      | order(sentAt desc)[0...20]{"id": _id, rating, comment, name, sentAt}`,
    { type: TYPE, site, app },
    { next: { revalidate: 3600 } },
  );

/** Everything, newest first. For /stats/feedback only. */
export const readAllFeedback = () =>
  client.fetch(
    `*[_type == $type && site == $site] | order(sentAt desc){
      "id": _id, app, version, rating, comment, name, contact, isPrivate, published, sentAt
    }`,
    { type: TYPE, site },
    { cache: "no-store" },
  );

/** Keeps the actions below on feedback, whatever id they are sent. */
function assertFeedbackId(id) {
  if (!id.startsWith(prefix)) throw new Error("Not a feedback id");
}

export async function setPublished(id, published) {
  assertFeedbackId(id);
  const entry = await client.getDocument(id);
  if (!entry) throw new Error("Feedback not found");
  if (published && entry.isPrivate) throw new Error("The sender asked to keep this private");
  await client.patch(id).set({ published }).commit();
}

export async function deleteFeedback(id) {
  assertFeedbackId(id);
  await client.delete(id);
}
