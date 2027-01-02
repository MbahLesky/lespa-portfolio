"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { deleteFeedback, setPublished } from "@/lib/feedback";
import { isSignedIn } from "@/lib/stats-auth";

/** Publishes, hides or deletes one entry, then refreshes the app pages. */
export async function moderateAction(formData) {
  // An action can be called directly, so the page's own lock isn't enough.
  if (!(await isSignedIn())) redirect("/stats/feedback");

  const id = String(formData.get("id") ?? "");
  const change = formData.get("change");
  let failed = false;
  try {
    if (change === "publish") await setPublished(id, true);
    if (change === "hide") await setPublished(id, false);
    if (change === "delete") await deleteFeedback(id);
    revalidatePath("/products/[slug]", "page");
  } catch (error) {
    console.error("[feedback] could not", change, error);
    failed = true;
  }
  redirect(failed ? "/stats/feedback?failed=1" : "/stats/feedback");
}
