"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { projects as fallbackProjects } from "@/content/projects";
import { CATEGORIES, caseStudies } from "@/content/caseStudies";
import { urlForImage } from "@/sanity/image";

/**
 * Selected Work — every project, filterable by category.
 *
 * The list and the images come from the case studies (src/content/caseStudies.js),
 * so each card shows that project's best case-study image and links to its page.
 * Copy (subtext, tags, live link) still comes from Sanity when a Sanity project
 * has the same slug, then from the fallback in src/content/projects.js, then from
 * the case study summary. A Sanity project with no case study is added at the end
 * with its own cover image.
 */
function buildItems(sanityProjects) {
  const sanity = sanityProjects && sanityProjects.length > 0 ? sanityProjects : [];
  const bySlug = (list) => Object.fromEntries(list.filter((p) => p.slug).map((p) => [p.slug, p]));
  const fromSanity = bySlug(sanity);
  const fromFallback = bySlug(fallbackProjects);

  const items = caseStudies.map((study) => {
    const copy = fromSanity[study.slug] || fromFallback[study.slug] || {};
    return {
      slug: study.slug,
      name: study.name,
      category: study.category,
      accentVar: study.accentVar,
      tags: copy.tags?.length ? copy.tags : study.tags,
      subtext: copy.subtext || study.summary,
      liveUrl: copy.liveUrl || study.liveUrl,
      image: study.thumb || study.images[0]?.src,
      imageAlt: study.images[0]?.alt || study.name,
      hoverImage: study.thumbHover,
      href: `/work/${study.slug}`,
      hasDownload: Boolean(study.download),
    };
  });

  const known = new Set(items.map((i) => i.slug));
  for (const proj of sanity) {
    if (!proj.slug || known.has(proj.slug)) continue;
    items.push({
      slug: proj.slug,
      name: proj.name,
      category: "Brand Identity",
      accentVar: proj.accentVar,
      tags: proj.tags || [],
      subtext: proj.subtext,
      liveUrl: proj.liveUrl,
      image: proj.coverImage
        ? urlForImage(proj.coverImage)?.width(1200).height(900).fit("crop").url()
        : proj.image,
      imageAlt: proj.coverImage?.alt || proj.imageAlt || proj.name,
      href: proj.liveUrl || null,
    });
  }
  return items;
}

export function SelectedWork({ projects: sanityProjects }) {
  const reducedMotion = useReducedMotion();
  const [filter, setFilter] = useState("All");
  const items = useMemo(() => buildItems(sanityProjects), [sanityProjects]);

  const counts = useMemo(() => {
    const c = { All: items.length };
    for (const cat of CATEGORIES) c[cat] = items.filter((i) => i.category === cat).length;
    return c;
  }, [items]);

  const visible = filter === "All" ? items : items.filter((i) => i.category === filter);

  const fadeUp = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <section id="work" className="snap-section relative overflow-hidden py-20 md:py-28">
      <div className="relative mx-auto w-full max-w-content px-6 md:px-8">
        <motion.div {...fadeUp} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              {"// 02. SELECTED WORK"}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-content sm:text-4xl lg:text-5xl">
              Selected Work
            </h2>
            <p className="mt-3 max-w-reading text-content-secondary">
              Brand identities, logo redesigns and the apps I designed and built.
            </p>
          </div>

          {/* Category filter */}
          <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {["All", ...CATEGORIES].map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-fast ${
                    active
                      ? "border-accent bg-accent text-action-fg"
                      : "border-border text-content-secondary hover:border-accent hover:text-accent"
                  }`}
                >
                  {cat}
                  <span className={`ml-2 ${active ? "opacity-80" : "opacity-60"}`}>{counts[cat]}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={false}
              delay={reducedMotion ? 0 : (idx % 3) * 0.06}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent hover:underline"
          >
            <span>All case studies</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/work#downloads"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-content-secondary hover:text-accent hover:underline"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download high-quality images</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, featured, delay, reducedMotion }) {
  const style = project.accentVar ? { "--project": `var(${project.accentVar})` } : undefined;
  const motionProps = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-40px" },
        transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <motion.article
      {...motionProps}
      style={style}
      className={`project-card group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface ${
        featured ? "sm:col-span-2" : ""
      }`}
    >
      {/* Image: rounded inset, crossfades to a second image on hover */}
      <div className="p-3 pb-0">
        <div
          className={`relative w-full overflow-hidden rounded-xl bg-background ${
            featured ? "aspect-[16/10]" : "aspect-[4/3]"
          }`}
        >
          {project.image && (
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes={featured ? "(min-width: 1024px) 760px, (min-width: 640px) 100vw, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          )}
          {project.hoverImage && (
            <Image
              src={project.hoverImage}
              alt=""
              aria-hidden="true"
              fill
              sizes={featured ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
          <span className="glass-strong absolute left-3 top-3 rounded-full border border-border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-content">
            {project.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-heading text-xl font-semibold text-content sm:text-2xl">
            {project.href ? (
              <Link href={project.href} className="after:absolute after:inset-0 after:content-['']">
                {project.name}
              </Link>
            ) : (
              project.name
            )}
          </h3>
          <span
            aria-hidden="true"
            className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-content-secondary transition-all duration-300 group-hover:border-project group-hover:bg-project group-hover:text-background"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </div>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-content-secondary">
          {project.subtext}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags?.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-project-faint px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-project"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.liveUrl ? (
          <div className="mt-auto pt-5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-content-secondary hover:text-project"
            >
              {project.liveUrl.replace(/^https?:\/\//, "")}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}
