import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Download } from "lucide-react";

import { appDownloads } from "@/lib/downloads";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const androidSteps = [
  "Download the file on your Android phone and open it.",
  "If Android asks, allow your browser to install apps.",
  "Tap Install. To update later, download again and install over it.",
];

/**
 * One app, laid out like a store listing: icon, name and one line when closed;
 * download, screenshots and details when open. A native <details>, so it opens
 * by keyboard and without JavaScript.
 */
export function ProductCard({ product }) {
  const { release } = product;

  return (
    <details
      id={product.slug}
      style={{ "--project": `var(${product.accentVar})` }}
      className="group scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-surface transition-colors open:border-project-soft hover:border-project-soft"
    >
      <summary className="flex cursor-pointer list-none items-center rounded-2xl focus-visible:-outline-offset-2 gap-4 p-5 sm:gap-6 sm:p-6 [&::-webkit-details-marker]:hidden">
        <Image
          src={product.icon}
          alt=""
          width={96}
          height={96}
          className="h-16 w-16 shrink-0 sm:h-24 sm:w-24"
        />
        <div className="min-w-0 flex-1">
          <h2 className="font-heading text-2xl font-semibold text-content">{product.name}</h2>
          <p className="mt-1 text-sm text-project">
            {product.category} · {product.platform}
          </p>
          <p className="mt-1 text-sm text-content">
            {release ? `Latest version ${release.version}` : product.status.label}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-content-secondary">{product.tagline}</p>
        </div>
        <ChevronDown
          className="h-5 w-5 shrink-0 text-content-secondary transition-transform group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>

      <div className="border-t border-border p-5 sm:p-6">
        <ProductDetails product={product} />
        <Link
          href={`/products/${product.slug}`}
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-project hover:underline"
        >
          Open the {product.name} page <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </details>
  );
}

/** Download, facts, screenshots, features and install steps. Also the body of /products/[slug]. */
export function ProductDetails({ product, headingLevel: Heading = "h3" }) {
  const { release, status } = product;
  const downloads = appDownloads(product);
  const several = downloads.length > 1;
  const facts = [
    ...(release
      ? [
          ["Latest version", release.version],
          ["Updated", dateFormat.format(new Date(release.date))],
          ["Size", downloads.map((d) => (several ? `${d.platform} ${d.size}` : d.size)).join(", ")],
        ]
      : [["Status", status.label]]),
    ["Requires", product.requires],
  ];

  return (
    <>
      {release ? (
        <div className="flex flex-wrap gap-4">
          {downloads.map((d) => (
            <a key={d.file} href={d.href} download={d.fileName} rel="nofollow" className="btn btn-primary w-full sm:w-auto">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download for {d.platform}
            </a>
          ))}
          <Link href={`/products/${product.slug}#feedback`} className="btn btn-secondary w-full sm:w-auto">
            Rate this app
          </Link>
        </div>
      ) : (
        <p className="max-w-reading text-content">{status.note}</p>
      )}

      <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-content-secondary">{label}</dt>
            <dd className="mt-1 text-sm text-content">{value}</dd>
          </div>
        ))}
      </dl>

      <ul
        aria-label={`${product.name} screenshots`}
        tabIndex={0}
        className="mt-8 flex snap-x gap-4 overflow-x-auto pb-2"
      >
        {product.screenshots.map((shot) => (
          <li
            key={shot.src}
            className={`shrink-0 snap-start ${shot.width ? "w-72 self-center sm:w-[32rem]" : "w-44 sm:w-56"}`}
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width ?? 720}
              height={shot.height ?? 1520}
              sizes={shot.width ? "(min-width: 640px) 512px, 288px" : "(min-width: 640px) 224px, 176px"}
              className="h-auto w-full rounded-xl border border-border"
            />
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <section>
          <Heading className="font-heading text-lg font-semibold text-content">About this app</Heading>
          <p className="mt-3 text-sm leading-relaxed text-content-secondary">{product.description}</p>
          <BulletList items={product.features} />
        </section>
        {release && (
          <div className="grid content-start gap-8">
            <section>
              <Heading className="font-heading text-lg font-semibold text-content">What&apos;s new</Heading>
              <BulletList items={release.notes} />
            </section>
            <section>
              <Heading className="font-heading text-lg font-semibold text-content">How to install</Heading>
              {downloads.map((d) => (
                <div key={d.file} className="mt-3">
                  {several && <p className="text-sm font-semibold text-content">{d.platform}</p>}
                  <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-content-secondary">
                    {(d.steps ?? androidSteps).map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </section>
          </div>
        )}
      </div>
    </>
  );
}

function BulletList({ items }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-content-secondary marker:text-project">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
