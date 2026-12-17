import Image from "next/image";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme/ThemeToggle";

/**
 * Header for the /work pages. The home page header is anchor-based (#work,
 * #contact…), which would go nowhere here, so this one links back to the home
 * page sections by full path.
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
        <nav aria-label="Pages" className="flex items-center gap-4 md:gap-8">
          <Link
            href="/work"
            className="font-mono text-xs tracking-wide text-content-secondary transition-colors duration-fast hover:text-accent md:text-sm"
          >
            All work
          </Link>
          <Link
            href="/work#downloads"
            className="hidden font-mono text-sm tracking-wide text-content-secondary transition-colors duration-fast hover:text-accent sm:inline"
          >
            Downloads
          </Link>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="glow-btn inline-flex items-center justify-center rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
