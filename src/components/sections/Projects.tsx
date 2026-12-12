"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { projects, Project, ProjectGroup } from "@/constants/projects";

const groups: { key: ProjectGroup; id: string; title: string; blurb: string; ids: string[] }[] = [
  {
    key: "professional",
    id: "projects",
    title: "Professional Projects",
    blurb: "Client work and team products.",
    ids: ["sanad", "zawqna", "zamak"],
  },
  {
    key: "personal",
    id: "personal-projects",
    title: "Personal Projects",
    blurb: "Built on my own, end to end.",
    ids: ["accounting-office", "aria", "helal", "portfolio", "wedding-invitation"],
  },
  {
    key: "university",
    id: "university-projects",
    title: "University Projects",
    blurb: "Coursework and term projects.",
    ids: ["strex-suite", "ccs-chest-xray", "clinic"],
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => (
  <Link href={`/projects/${project.id}`}>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -10,
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(255,107,0,0.1)",
      }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative h-full overflow-hidden rounded-2xl border ${project.color} bg-white/5 p-8 transition-all hover:bg-white/10 hover:border-cyber-orange/50`}
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="rounded-lg bg-black/40 p-3">
          <project.icon className="h-6 w-6" />
        </div>
        <div className="flex gap-4">
          {project.github && project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="h-5 w-5 cursor-pointer text-gray-500 transition-colors hover:text-white" />
            </a>
          )}
          {project.link && project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="h-5 w-5 cursor-pointer text-gray-500 transition-colors hover:text-white" />
            </a>
          )}
        </div>
      </div>

      <h3 className="mb-3 text-xl font-bold text-white group-hover:text-cyber-orange transition-colors">
        {project.title}
      </h3>
      <p className="mb-6 text-sm leading-relaxed text-gray-400">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-gray-500"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  </Link>
);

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
            className={`w-full ${groupIndex === 0 ? "pt-24" : "pt-4"} pb-16`}
          >
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">{group.title}</h2>
              <div className="mt-2 h-1 w-20 bg-cyber-orange" />
              <p className="mt-4 max-w-2xl text-sm text-gray-400">{group.blurb}</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
