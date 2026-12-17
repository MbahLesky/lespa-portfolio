import { links } from "@/content/copy";

/**
 * Opens the Lexa chat widget (served from ai.iamlespa.com, loaded in layout.jsx).
 *
 * The widget exposes no API, but its launcher is a `.la-btn` button, so a click
 * on it opens the panel. If the widget has not loaded (blocked, offline), the
 * visitor goes to WhatsApp instead, so the button never does nothing.
 */
export function openLexa(event) {
  if (typeof document === "undefined") return;
  const launcher = document.querySelector(".la-btn");
  if (launcher) {
    event?.preventDefault?.();
    launcher.click();
    return;
  }
  if (event?.currentTarget?.tagName !== "A") {
    window.open(links.whatsapp, "_blank", "noopener,noreferrer");
  }
}
