"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/** Switches between dark and light. Renders a placeholder until mounted. */
export function ThemeToggle({ className = "" }) {
  const { resolvedTheme, setTheme } = useTheme();
  // true on the client, false during SSR, without a setState-in-effect
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const isLight = mounted && resolvedTheme === "light";
  const label = isLight ? "Switch to dark mode" : "Switch to light mode";

  return (
    <button
      type="button"
      onClick={() => setTheme(isLight ? "dark" : "light")}
      aria-label={label}
      title={label}
      className={`flex h-9 w-9 items-center justify-center rounded-md border border-border text-content-secondary transition-colors duration-fast hover:border-accent hover:text-accent ${className}`}
    >
      {mounted ? (
        isLight ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <span className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
