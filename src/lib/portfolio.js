import { caseStudies } from "@/content/caseStudies";

/** Client brands and products on the site. The Lespa brand itself is not counted. */
export const portfolioCount = caseStudies.filter((study) => study.slug !== "lespa").length;

/** Replaces "{count}" in a stat with the live project count. */
export const withCount = (text) => text.replace("{count}", String(portfolioCount));
