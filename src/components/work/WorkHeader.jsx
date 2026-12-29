import Image from "next/image";
import Link from "next/link";

import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const LINKS = [
  { label: "All work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Downloads", href: "/work#downloads" },
];

/**
 * Header for the /work, /products and /services pages. The home page header is anchor-based (#work,
 * #contact…), which would go nowhere here, so this one links back to the home
 * page sections by full path. Below md the links move into the menu button.
 */
export function WorkHeader() {
  return (
    <header className="glass-chrome fixed inset-x-0 top-0 z-40 border-b border-border">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-6 py-2 md:px-8 md:py-3">
        <Link href="/" aria-label="Lespa — home" className="flex items-center">
          <Image
            src="/global_assets/lespa_wordmark_green_dark.svg"
            alt="Lespa"
            width={80}
            height={60}
            className="h-10 w-auto"
          />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3 md:gap-8">
          <nav aria-label="Pages" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-content-secondary transition-colors duration-fast hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="btn btn-primary hidden whitespace-nowrap px-4 py-2 text-sm min-[360px]:inline-flex"
          >
            Start a project
          </Link>
          <MobileMenu
            links={[{ label: "Home", href: "/" }, ...LINKS]}
            contactHref="/#contact"
            className="md:hidden"
          />
        </div>
      </div>
    </header>
  );
}
