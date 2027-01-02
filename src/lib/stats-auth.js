import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * The lock on /stats and the pages under it: one password, set as STATS_PASSWORD in Vercel. The cookie
 * holds an expiry signed with that password, so changing it signs everyone out.
 */
const COOKIE = "lespa_stats";
const DAYS = 30;

const password = () => process.env.STATS_PASSWORD?.trim() ?? "";
const sign = (text) => createHmac("sha256", password()).update(text).digest("hex");
const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export const hasPassword = () => password().length > 0;

export async function isSignedIn() {
  if (!hasPassword()) return false;
  const [expires = "", signature = ""] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return Number(expires) > Date.now() && same(signature, sign(`stats:${expires}`));
}

export async function signIn(attempt) {
  // Signing both sides makes them the same length, whatever was typed.
  if (!hasPassword() || !same(sign(`password:${attempt}`), sign(`password:${password()}`))) return false;
  const expires = Date.now() + DAYS * 24 * 60 * 60 * 1000;
  (await cookies()).set(COOKIE, `${expires}.${sign(`stats:${expires}`)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/stats",
    maxAge: DAYS * 24 * 60 * 60,
  });
  return true;
}

export async function signOut() {
  (await cookies()).delete({ name: COOKIE, path: "/stats" });
}
