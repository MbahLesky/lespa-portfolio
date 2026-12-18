"use client";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { LexaStrip } from "@/components/sections/LexaStrip";
import { Process } from "@/components/sections/Process";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { BackdropField } from "@/components/shared/BackdropField";

/**
 * The home page (2026 "Calm signal" refresh).
 *
 * 1. Hero and proof strip
 * 2. Intro
 * 3. Selected work (featured case study, then the grid)
 * 4. Services
 * 5. Process (closes on a Bone band)
 * 6. About (opens on a Bone band)
 * 7. Meet Lexa
 * 8. Contact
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
        <Intro content={siteContent} />
        <SelectedWork projects={projects} />
        <WhatIDo content={siteContent} />
        <Process content={siteContent} />
        <About content={siteContent} />
        <LexaStrip />
        <Contact content={siteContent} />
      </main>
    </>
  );
}
