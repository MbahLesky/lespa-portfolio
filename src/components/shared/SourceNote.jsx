"use client";

import { useEffect } from "react";

import { SOURCE_COOKIE, sourceFromParams, sourceFromReferrer } from "@/lib/source";

/**
 * Remembers which site sent this visitor until they close the browser, so a
 * download can be credited to it. By the time someone taps Download, the page
 * before it is one of ours. It holds a name like "google" and nothing else.
 */
export function SourceNote() {
  useEffect(() => {
    const source =
      sourceFromParams(new URLSearchParams(window.location.search)) ??
      sourceFromReferrer(document.referrer, window.location.hostname);
    if (source) document.cookie = `${SOURCE_COOKIE}=${source}; path=/; SameSite=Lax`;
  }, []);
  return null;
}
