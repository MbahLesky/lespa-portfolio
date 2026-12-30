"use client";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { LexaStrip } from "@/components/sections/LexaStrip";
import { Process } from "@/components/sections/Process";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { BackdropField } from "@/components/shared/BackdropField";

/**
 * The home page (2026 "Calm signal" refresh).
 *
 * 1. Hero and proof strip
 * 2. Selected work (one featured case study, then three picks)
 * 3. Services
 * 4. Process
 * 5. About (opens on a Bone band)
 * 6. Meet Lexa
 * 7. Contact
 *
 * Each section says one thing once. Detail lives on /work, /services and
 * /products, so the home page stays short, above all on a phone.
 *
 * Content is on screen without waiting for animation: no section starts hidden.
 * The pointer light follows the mouse and reveals the brand pattern around it.
 */
export function HomeShell({ projects, siteContent }) {
  return (
    <>
      {/* Behind everything: the pointer light and the pattern it reveals. */}
      <BackdropField />
      <SiteHeader />
      <main id="main" className="relative z-10">
        <Hero content={siteContent} />
        <SelectedWork projects={projects} />
        <WhatIDo />
        <Process content={siteContent} />
        <About content={siteContent} />
        <LexaStrip />
        <Contact content={siteContent} />
      </main>
    </>
  );
}
