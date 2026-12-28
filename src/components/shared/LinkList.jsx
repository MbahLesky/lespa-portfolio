import Link from "next/link";

/** A heading and a row of links to related pages. `links` is [label, href] pairs. */
export function LinkList({ heading, links }) {
  if (!links.length) return null;
  return (
    <section className="mt-16">
      <h2 className="font-heading text-xl font-semibold text-content">{heading}</h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex rounded-full border border-border-strong px-4 py-2 text-sm text-content-secondary transition-colors duration-fast hover:border-accent hover:text-content"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
