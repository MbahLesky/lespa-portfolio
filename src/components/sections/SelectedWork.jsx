"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { CornerFrame } from "@/components/brand/CornerFrame";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { workRefresh } from "@/content/copy";
import { projects as fallbackProjects } from "@/content/projects";
import { caseStudies } from "@/content/caseStudies";

/**
 * Selected Work: one featured case study and three more, one for each kind of
 * work. `workRefresh.picks` chooses them; every project is on /work.
 *
 * The list and the images come from the case studies (src/content/caseStudies.js),
 * so each card shows that project's best case-study image and links to its page.
 * Copy (subtext, tags, live link) still comes from Sanity when a Sanity project
 * has the same slug, then from the fallback in src/content/projects.js, then from
 * the case study summary.
 */
function buildItems(sanityProjects) {
  const sanity = sanityProjects && sanityProjects.length > 0 ? sanityProjects : [];
  const bySlug = (list) => Object.fromEntries(list.filter((p) => p.slug).map((p) => [p.slug, p]));
  const fromSanity = bySlug(sanity);
  const fromFallback = bySlug(fallbackProjects);

  return caseStudies.map((study) => {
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
    };
  });
}

export function SelectedWork({ projects: sanityProjects }) {
  const items = useMemo(() => buildItems(sanityProjects), [sanityProjects]);
  const [featured, ...rest] = workRefresh.picks.map((slug) => items.find((item) => item.slug === slug)).filter(Boolean);

  return (
    <section id="work" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-content px-6 md:px-8">
        <Eyebrow>{workRefresh.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.015em] text-content lg:text-5xl">
          {workRefresh.heading}
        </h2>
        <p className="mt-4 max-w-reading text-content-secondary">{workRefresh.body}</p>

        {featured ? <FeaturedCard project={featured} /> : null}

        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
          <Link href="/work" className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
            <span>See all {items.length} projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-content-secondary hover:text-accent hover:underline"
          >
            <span>Try the apps I&apos;ve built</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
