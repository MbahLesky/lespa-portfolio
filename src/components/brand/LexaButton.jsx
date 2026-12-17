"use client";

import { openLexa } from "@/lib/lexa";

/** A button that opens the Lexa chat widget. */
export function LexaButton({ children, className = "btn-primary" }) {
  return (
    <button type="button" onClick={openLexa} className={`btn ${className}`}>
      {children}
    </button>
  );
}
