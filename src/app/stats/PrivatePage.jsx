import Link from "next/link";

import { WorkHeader } from "@/components/work/WorkHeader";
import { hasPassword, isSignedIn } from "@/lib/stats-auth";
import { signInAction, signOutAction } from "./actions";

const PAGES = [
  ["/stats", "Downloads"],
  ["/stats/feedback", "Feedback"],
];

/** The frame of the pages under /stats. Renders `children` only once signed in. */
export async function PrivatePage({ title, path, wrong, children }) {
  const signedIn = await isSignedIn();
  return (
    <>
      <WorkHeader />
      <main id="main" className="relative z-10 min-h-screen bg-gradient-dark-surface pb-28 pt-24 md:pt-28">
        <div className="mx-auto w-full max-w-content px-6 md:px-8">
          {signedIn && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <nav aria-label="Private pages" className="flex gap-6 text-sm">
                {PAGES.map(([href, label]) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={href === path ? "page" : undefined}
                    className={href === path ? "font-semibold text-content" : "text-content-secondary hover:text-content"}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
              <form action={signOutAction}>
                <button type="submit" className="btn btn-secondary px-4 py-2 text-sm">
                  Sign out
                </button>
              </form>
            </div>
          )}
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-content sm:text-5xl">{title}</h1>
          {signedIn ? children : <SignIn path={path} wrong={wrong} />}
        </div>
      </main>
    </>
  );
}

function SignIn({ path, wrong }) {
  if (!hasPassword()) return <p className="mt-4 text-content-secondary">This page isn&apos;t set up yet.</p>;
  return (
    <form action={signInAction} className="mt-8 max-w-md">
      <input type="hidden" name="path" value={path} />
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
        Open
      </button>
    </form>
  );
}
