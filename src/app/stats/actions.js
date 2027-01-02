"use server";

import { redirect } from "next/navigation";

import { signIn, signOut } from "@/lib/stats-auth";

export async function signInAction(formData) {
  const ok = await signIn(String(formData.get("password") ?? "").trim());
  // Slows down anyone guessing.
  if (!ok) await new Promise((resolve) => setTimeout(resolve, 1500));
  const path = formData.get("path") === "/stats/feedback" ? "/stats/feedback" : "/stats";
  redirect(ok ? path : `${path}?wrong=1`);
}

export async function signOutAction() {
  await signOut();
  redirect("/stats");
}
