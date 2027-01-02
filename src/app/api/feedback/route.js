import { NextResponse, after } from "next/server";

import { getProduct } from "@/content/products";
import { saveFeedback } from "@/lib/feedback";
import { feedbackSchema } from "@/lib/feedback-schema";
import { resend } from "@/lib/resend";
import { siteUrl } from "@/lib/site";

/** Saves a rating and comment on an app, then emails Lespa about it. */
export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // A field people can't see. Only a bot fills it in, and it is told all went well.
  if (payload?.website) return NextResponse.json({ ok: true });

  const parsed = feedbackSchema.safeParse(payload);
  const product = parsed.success && getProduct(parsed.data.app);
  if (!product) return NextResponse.json({ error: "Validation failed." }, { status: 400 });

  const entry = { ...parsed.data, version: product.release?.version ?? "" };
  try {
    await saveFeedback(entry);
  } catch (error) {
    console.error("[feedback] not saved", error);
    return NextResponse.json({ error: "Failed to save feedback." }, { status: 502 });
  }

  // The feedback is safe by now, so a failed email doesn't fail the request.
  after(() => notify(product, entry));
  return NextResponse.json({ ok: true });
}

async function notify(product, { rating, comment, name, contact, isPrivate }) {
  try {
    const { error } = await resend.emails.send({
      from: "App Feedback <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL,
      subject: `${product.name}: ${rating} of 5 stars`,
      text: [
        `${"★".repeat(rating)}${"☆".repeat(5 - rating)}  ${product.name}`,
        "",
        comment || "No comment.",
        "",
        `From: ${name || "No name given"}`,
        `Contact: ${contact || "None given"}`,
        isPrivate ? "They asked to keep this private." : "You can show this on the app's page.",
        "",
        `${siteUrl}/stats/feedback`,
      ].join("\n"),
    });
    if (error) throw error;
  } catch (error) {
    console.error("[feedback] saved, but the email failed", error);
  }
}
