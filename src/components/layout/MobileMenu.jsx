"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Sparkles, X } from "lucide-react";

import { openLexa } from "@/lib/lexa";

/**
 * Menu button and drop-down panel for small screens, shared by both headers.
 *
 * Must sit inside a positioned <header>: the panel hangs from its bottom edge.
 * `links` is [{ label, href }]. `className` hides the whole thing at the
 * breakpoint where the header shows its own links. The panel closes on a link,
 * Escape, a tap outside, or when focus moves out of it.
 */
export function MobileMenu({ links, contactHref, className = "" }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);
  const Icon = open ? X : Menu;

  return (
    <div
      ref={rootRef}
      className={className}
      onBlur={(event) => {
        if (event.relatedTarget && !rootRef.current?.contains(event.relatedTarget)) close();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex h-10 w-10 items-center justify-center rounded-md border border-border-strong text-content transition-colors duration-fast hover:border-accent hover:text-accent"
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-border bg-background px-6 pb-6 pt-2 md:px-8"
      >
        <nav aria-label="Menu">
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b border-border">
                <Link
                  href={link.href}
                  onClick={close}
                  className="block py-3.5 font-heading text-lg font-medium text-content transition-colors duration-fast hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={(event) => {
              openLexa(event);
              close();
            }}
            className="btn btn-secondary px-3 py-3 text-sm"
          >
            <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
            Ask Lexa
          </button>
          <Link href={contactHref} onClick={close} className="btn btn-primary px-3 py-3 text-sm">
            Start a project
          </Link>
        </div>
      </div>
    </div>
  );
}
