import { after } from "next/server";

import { getProduct } from "@/content/products";
import { recordDownload } from "@/lib/download-stats";
import { appDownloads } from "@/lib/downloads";
import { SOURCE_COOKIE, isSource, sourceFromParams, sourceFromReferrer } from "@/lib/source";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp\/|curl|wget|python|headless|lighthouse/i;

/** Counts a download, then sends the visitor to the file. The file never waits on the count. */
export async function GET(request, { params }) {
  const { app, platform } = await params;
  const product = getProduct(app);
  const download = product && appDownloads(product).find((d) => d.key === platform);
  if (!download) return new Response("Not found", { status: 404 });

  if (isRealDownload(request)) {
    const country = request.headers.get("x-vercel-ip-country") ?? "";
    const entry = {
      app,
      platform,
      country: /^[A-Z]{2}$/.test(country) ? country : "ZZ",
      source: sourceOf(request),
    };
    after(async () => {
      try {
        await recordDownload(entry);
        console.info("[downloads] counted", entry);
      } catch (error) {
        console.error("[downloads] not counted", entry, error);
      }
    });
  }

  return new Response(null, {
    status: 307,
    headers: { Location: download.file, "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

/** Leaves out link previews, crawlers and a phone resuming a download it already started. */
function isRealDownload(request) {
  const agent = request.headers.get("user-agent") ?? "";
  const range = request.headers.get("range");
  return request.method === "GET" && agent && !BOT.test(agent) && (!range || range.startsWith("bytes=0-"));
}

function sourceOf(request) {
  const { searchParams, hostname } = request.nextUrl;
  const remembered = request.cookies.get(SOURCE_COOKIE)?.value;
  return (
    sourceFromParams(searchParams) ??
    sourceFromReferrer(request.headers.get("referer"), request.headers.get("host")?.split(":")[0] ?? hostname) ??
    (isSource(remembered) ? remembered : "direct")
  );
}
