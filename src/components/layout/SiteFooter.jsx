import Image from "next/image";
import Link from "next/link";

import { footerRefresh, socials } from "@/content/copy";

/**
 * Footer (2026 refresh). It scrolls with the page now, instead of pinning a bar
 * to the bottom of every screen. Socials live here and in Contact only.
 */
const WORK = ["Behance", "Dribbble", "Pinterest", "GitHub"];
const FOLLOW = ["Instagram", "LinkedIn", "TikTok", "X", "Facebook"];

export function SiteFooter() {
  const year = new Date().getFullYear();
  const pick = (labels) => labels.map((label) => socials.find((s) => s.label === label)).filter(Boolean);

  return (
    <footer className="relative z-10 border-t border-border">
      <div className="mx-auto grid w-full max-w-content grid-cols-2 gap-12 px-6 py-16 md:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
          <Image src="/global_assets/lespa_wordmark_green_dark.svg" alt="Lespa" width={80} height={60} className="h-9 w-auto self-start" />
          <p className="max-w-xs text-sm leading-relaxed text-content-secondary">{footerRefresh.tagline}</p>
        </div>
        <FooterColumn heading="Site">
          {footerRefresh.site.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-sm text-content hover:text-accent">
                {link.label}
              </Link>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn heading="See the work">
          {pick(WORK).map((s) => (
            <SocialItem key={s.label} social={s} />
          ))}
        </FooterColumn>
        <FooterColumn heading="Follow @iamlespa">
          {pick(FOLLOW).map((s) => (
            <SocialItem key={s.label} social={s} />
          ))}
        </FooterColumn>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-content flex-col gap-2 px-6 py-6 text-xs text-content-secondary sm:flex-row sm:justify-between md:px-8">
          <span>© {year} Lespa · Mbah Lesky</span>
          <span>{footerRefresh.credit}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ heading, children }) {
  return (
    <div>
      <h2 className="eyebrow text-content-secondary">{heading}</h2>
      <ul className="mt-4 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

function SocialItem({ social }) {
  return (
    <li>
      <a href={social.href} target="_blank" rel="noreferrer" className="text-sm text-content hover:text-accent">
        {social.label}
      </a>
    </li>
  );
}
