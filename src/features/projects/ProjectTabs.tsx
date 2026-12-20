"use client";

import { useState } from "react";
import Link from "next/link";
import { ImageSlot } from "@/components/ImageSlot";
import { Section } from "@/components/Section";
import type { Project, ProjectCategory } from "@/types";

type Props = {
  categories: { id: ProjectCategory; label: string }[];
  projects: Project[];
};

// The whole Projects section. The tabs sit on the right, on the same line as the title.
// UX/UI & AI: big image card, then title and one line.
function ProjectCard({ project }: { project: Project }) {
  const inner = (
    <>
      {/* Saturn rings: lilac rings grow out behind the image on hover. Style: .saturn in globals.css */}
      <div className="saturn relative isolate">
        <span aria-hidden className="saturn-ring saturn-ring-1" />
        <span aria-hidden className="saturn-ring saturn-ring-2" />
        <ImageSlot
          src={project.image}
          alt={`${project.title} preview`}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="aspect-[16/10] transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl font-medium leading-tight tracking-tight transition-colors duration-200 group-hover:text-accent">
          {project.title}
        </h3>
        <span className="shrink-0 font-mono text-xs text-muted">{project.year}</span>
      </div>
      <p className="mt-1.5 text-body">{project.summary}</p>
    </>
  );
  return (
    <li className="saturn-card group">
      {project.caseStudy ? (
        <Link href={`/projects/${project.id}`} className="block">
          {inner}
        </Link>
      ) : project.link ? (
        <a href={project.link} target="_blank" rel="noreferrer" className="block">
          {inner}
        </a>
      ) : (
        inner
      )}
    </li>
  );
}

// Graphic design: image tile grid, so the visuals lead.
function GraphicTile({ project }: { project: Project }) {
  const inner = (
    <>
      <ImageSlot
        src={project.image}
        alt={project.title}
        sizes="(min-width: 768px) 33vw, 50vw"
        className="aspect-[1080/1528] transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none"
      />
      <h3 className="mt-3 font-medium transition-colors group-hover:text-accent">
        {project.title}
        {project.link && (
          <span aria-hidden className="ml-1 inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">↗</span>
        )}
        {project.link && !project.link.startsWith("/") && <span className="sr-only"> (opens in a new tab)</span>}
      </h3>
      <p className="font-mono text-[11px] text-muted">
        {project.tags.join(" · ")} · {project.year}
      </p>
    </>
  );
  return (
    <li className="group">
      {project.link?.startsWith("/") ? (
        <Link href={project.link} className="block">
          {inner}
        </Link>
      ) : project.link ? (
        <a href={project.link} target="_blank" rel="noreferrer" className="block">
          {inner}
        </a>
      ) : (
        inner
      )}
    </li>
  );
}

export function ProjectTabs({ categories, projects }: Props) {
  const [active, setActive] = useState<ProjectCategory>(categories[0].id);
  const list = projects.filter((p) => p.category === active);

  // The tabs sit on the right, on the same line as the "Projects" title.
  const tabs = (
    <div role="tablist" aria-label="Project type" className="flex gap-2">
      {categories.map((c) => {
        const selected = c.id === active;
        const count = projects.filter((p) => p.category === c.id).length;
        return (
          <button
            key={c.id}
            type="button"
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={selected}
            aria-controls="projects-panel"
            onClick={() => setActive(c.id)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              selected ? "border-ink bg-ink text-paper" : "border-line bg-paper hover:border-ink"
            }`}
          >
            {c.label} <span className={`font-mono text-[11px] ${selected ? "text-support" : "text-muted"}`}>{count}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <Section id="projects" title="Projects" aside={tabs} className="bg-lilac">
      <div>
        <div id="projects-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="min-w-0">
          {active === "graphic" ? (
            <ul key={active} className="tab-in grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6">
              {list.map((p) => (
                <GraphicTile key={p.id} project={p} />
              ))}
            </ul>
          ) : (
            <ul key={active} className="tab-in grid gap-x-8 gap-y-14 sm:grid-cols-2">
              {list.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}
