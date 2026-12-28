import Image from "next/image";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme/ThemeToggle";

/**
 * Header for the /work, /products and /services pages. The home page header is anchor-based (#work,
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
        <nav aria-label="Pages" className="flex items-center gap-3 md:gap-8">
          <Link
            href="/work"
            className="hidden text-sm text-content-secondary transition-colors duration-fast hover:text-accent sm:inline"
          >
            All work
          </Link>
          <Link
            href="/products"
            className="text-sm text-content-secondary transition-colors duration-fast hover:text-accent"
          >
            Products
          </Link>
          <Link
            href="/services"
            className="hidden text-sm text-content-secondary transition-colors duration-fast hover:text-accent sm:inline"
          >
            Services
          </Link>
          <Link
            href="/work#downloads"
            className="hidden text-sm text-content-secondary transition-colors duration-fast hover:text-accent md:inline"
          >
            Downloads
          </Link>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="btn btn-primary hidden whitespace-nowrap px-4 py-2 text-sm min-[360px]:inline-flex"
          >
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
}
