"use client";

import React from "react";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { projects, Project, ProjectGroup } from "@/constants/projects";
import { Reveal } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const groups: {
  key: ProjectGroup;
  id: string;
  kicker: string;
  title: string;
  blurb: string;
  ids: string[];
}[] = [
  {
    key: "professional",
    id: "projects",
    kicker: "Selected work",
    title: "Professional Projects",
    blurb: "Client work and team products.",
    ids: ["sanad", "zawqna", "zamak"],
  },
  {
    key: "personal",
    id: "personal-projects",
    kicker: "Built on my own",
    title: "Personal Projects",
    blurb: "End to end, from the first commit to the deployed link.",
    ids: ["accounting-office", "aria", "helal", "portfolio"],
  },
  {
    key: "university",
    id: "university-projects",
    kicker: "Coursework",
    title: "University Projects",
    blurb: "Term projects and course builds.",
    ids: ["strex-suite", "ccs-chest-xray", "clinic"],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasLive = Boolean(project.link && project.link !== "#");
  const hasRepo = Boolean(project.github && project.github !== "#");

  return (
    <Reveal delay={index * 0.07} className="h-full" noBlur>
      <div data-card data-cursor="View" className="flip-card group relative h-full">
        <div className="relative h-full">
          {/* Front face: the screenshot, the name, the stack */}
          <div className="flip-front relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
            <div
              className="relative aspect-[16/10] w-full overflow-hidden"
              style={{ background: project.accent }}
            >
              {project.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top opacity-95 transition-transform duration-700 group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <project.icon className="h-12 w-12 text-white/85" strokeWidth={1.5} />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
              <span className="absolute bottom-3 left-4 rounded-full bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85 backdrop-blur-sm">
                {project.group}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-6">
              <h3 className="text-lg font-bold leading-snug text-white transition-colors group-hover:text-cyber-orange">
                {project.title}
              </h3>
              <p className="hidden text-sm leading-relaxed text-gray-400 [@media(hover:none)]:block">
                {project.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/5 px-3 py-1 text-[11px] font-medium text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Back face: what it is, revealed on hover */}
          <div className="flip-back absolute inset-0 flex flex-col justify-between rounded-3xl border border-white/15 bg-[#0b1220]/95 p-6">
            <div className="min-h-0">
              <h3 className="text-lg font-bold text-white">{project.title}</h3>
              <p className="mt-3 line-clamp-6 text-sm leading-relaxed text-gray-400">
                {project.description}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-cyber-orange">
                Open project <span aria-hidden>&rarr;</span>
              </span>
              <div className="relative z-20 flex items-center gap-3">
                {hasRepo ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="text-gray-500 transition-colors hover:text-white"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                ) : null}
                {hasLive ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live site`}
                    className="text-gray-500 transition-colors hover:text-white"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* One stretched link makes the whole card open the project page */}
        <Link
          href={`/projects/${project.id}`}
          aria-label={`Open ${project.title}`}
          className="absolute inset-0 z-10 rounded-3xl"
        />
      </div>
    </Reveal>
  );
}

const Projects = () => {
  return (
    <div className="w-full">
      {groups.map((group, groupIndex) => {
        const items = group.ids
          .map((id) => projects.find((project) => project.id === id))
          .filter((project): project is Project => Boolean(project));

        if (items.length === 0) return null;

        return (
          <section
            key={group.key}
            id={group.id}
            className={`w-full ${groupIndex === 0 ? "pt-24" : "pt-16"} pb-10`}
          >
            <SectionHeading
              kicker={group.kicker}
              title={group.title}
              blurb={group.blurb}
              accent={group.key === "personal" ? "blue" : "orange"}
            />

            <div
              className={
                group.key === "personal"
                  ? "grid gap-6 sm:grid-cols-2"
                  : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              }
            >
              {items.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default Projects;
