"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";

import { CornerFrame } from "@/components/brand/CornerFrame";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { workRefresh } from "@/content/copy";
import { projects as fallbackProjects } from "@/content/projects";
import { CATEGORIES, caseStudies } from "@/content/caseStudies";
import { urlForImage } from "@/sanity/image";

/**
 * Selected Work — one featured case study, then every other project, filterable
 * by category (2026 refresh: the first case study is the flagship).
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
  const [filter, setFilter] = useState("All");
  const items = useMemo(() => buildItems(sanityProjects), [sanityProjects]);
  const [featured, ...rest] = items;

  const counts = useMemo(() => {
    const c = { All: items.length };
    for (const cat of CATEGORIES) c[cat] = items.filter((i) => i.category === cat).length;
    return c;
  }, [items]);

  const matches = (item) => filter === "All" || item.category === filter;
  const visible = rest.filter(matches);
  const showFeatured = featured && matches(featured);

  return (
    <section id="work" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-content px-6 md:px-8">
        <Eyebrow>{workRefresh.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.015em] text-content lg:text-5xl">
          {workRefresh.heading}
        </h2>
        <p className="mt-4 max-w-reading text-content-secondary">{workRefresh.body}</p>

        <div role="tablist" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-2">
          {["All", ...CATEGORIES].map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors duration-fast ${
                  active
                    ? "border-action bg-action text-action-fg"
                    : "border-border-strong text-content-secondary hover:border-accent hover:text-content"
                }`}
              >
                {cat}
                <span className={`ml-2 ${active ? "opacity-70" : "opacity-60"}`}>{counts[cat]}</span>
              </button>
            );
          })}
        </div>

        {showFeatured ? <FeaturedCard project={featured} /> : null}

        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
          <Link href="/work" className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
            <span>All case studies</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/work#downloads"
            className="inline-flex items-center gap-2 text-content-secondary hover:text-accent hover:underline"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download high-quality images</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

const projectStyle = (project) => (project.accentVar ? { "--project": `var(${project.accentVar})` } : undefined);

/** The flagship: a wide image and the case study beside it. */
function FeaturedCard({ project }) {
  return (
    <article
      style={projectStyle(project)}
      className="project-card group relative mt-10 grid items-center gap-8 rounded-xl border border-transparent bg-surface p-4 sm:p-6 lg:grid-cols-12"
    >
      <div className="relative p-3 text-project lg:col-span-7">
        <CornerFrame size={10} />
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-background">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 680px, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : null}
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:col-span-5 lg:pr-4">
        <span className="eyebrow text-project">{workRefresh.featuredLabel}</span>
        <h3 className="font-heading text-4xl font-semibold leading-tight text-content">
          {project.href ? (
            <Link href={project.href} className="after:absolute after:inset-0 after:content-['']">
              {project.name}
            </Link>
          ) : (
            project.name
          )}
        </h3>
        <p className="leading-relaxed text-content-secondary">{project.subtext}</p>
        <Tags tags={project.tags} />
        <div className="flex flex-wrap items-center gap-6 text-sm font-semibold">
          <span className="inline-flex items-center gap-2 text-project">
            Read the case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 font-normal text-content-secondary hover:text-project"
            >
              Live project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** Grid card. No box: the image carries a corner frame in the project's colour. */
function ProjectCard({ project }) {
  return (
    <article style={projectStyle(project)} className="group relative flex flex-col gap-4">
      <div className="relative p-3 text-project">
        <CornerFrame size={12} />
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-surface">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : null}
          {project.hoverImage ? (
            <Image
              src={project.hoverImage}
              alt=""
              aria-hidden="true"
              fill
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          ) : null}
        </div>
      </div>
      <div className="flex flex-col gap-2 px-3">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-heading text-2xl font-semibold text-content">
            {project.href ? (
              <Link href={project.href} className="after:absolute after:inset-0 after:content-['']">
                {project.name}
              </Link>
            ) : (
              project.name
            )}
          </h3>
          <span className="shrink-0 text-sm text-project">{project.category}</span>
        </div>
        <p className="line-clamp-3 text-sm leading-relaxed text-content-secondary">{project.subtext}</p>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 mt-1 inline-flex w-fit items-center gap-1.5 text-sm text-content-secondary hover:text-project"
          >
            {project.liveUrl.replace(/^https?:\/\//, "")}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}

function Tags({ tags }) {
  if (!tags?.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.slice(0, 4).map((tag) => (
        <li key={tag} className="rounded-full bg-raised px-3 py-1 text-xs text-content-secondary">
          {tag}
        </li>
      ))}
    </ul>
  );
}
