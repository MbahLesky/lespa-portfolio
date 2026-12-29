"use client";

import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { Sparkles } from "lucide-react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { openLexa } from "@/lib/lexa";

/**
 * Home page header (2026 refresh).
 *
 * Wordmark left, four section links in the body font, then the two actions the
 * hero also offers: Ask Lexa and Start a project. Below lg the links
 * move into the menu button's panel and the actions stay.
 *
 * The thin progress line under it is the one piece of the old header kept: it
 * is quiet, and it tells a reader how long the page is.
 */
const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "#what-i-do" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export function SiteHeader() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <header className="glass-chrome fixed inset-x-0 top-0 z-40 border-b border-border">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-6 py-3 md:px-8">
        <a href="#hero" aria-label="Lespa, back to top" className="flex items-center">
          <Image
            src="/global_assets/lespa_wordmark_green_dark.svg"
            alt="Lespa"
            width={80}
            height={60}
            preload
            className="h-9 w-auto"
          />
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-content-secondary transition-colors duration-fast hover:text-content"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={openLexa}
            className="btn btn-secondary hidden px-4 py-2 text-sm sm:inline-flex"
          >
            <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
            Ask Lexa
          </button>
          <a href="#contact" className="btn btn-primary hidden whitespace-nowrap px-4 py-2 text-sm min-[360px]:inline-flex">
            Start a project
          </a>
          <MobileMenu links={LINKS} contactHref="#contact" className="lg:hidden" />
        </div>
      </div>

      {/* Scroll progress. Transform-only, so it never triggers layout. */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reducedMotion ? scrollYProgress : progress }}
        className="h-0.5 origin-left bg-accent"
      />
    </header>
  );
}
