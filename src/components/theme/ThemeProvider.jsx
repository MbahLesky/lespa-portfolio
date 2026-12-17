"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Dark by default (the original look). The toggle in the header switches to
 * light, and the choice is remembered in localStorage. next-themes writes the
 * `dark` / `light` class on <html> before first paint, so there is no flash.
 */
export function ThemeProvider({ children }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      themes={["dark", "light"]}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
