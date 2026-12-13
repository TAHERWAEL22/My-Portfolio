"use client";

import React from "react";
import { Brain, Code2, Lock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    icon: <Brain className="h-8 w-8 text-cyber-orange" />,
    skills: ["Gemini API", "Large Language Models (LLMs)", "n8n Automation", "PyTorch"],
  },
  {
    title: "Software Engineering",
    icon: <Code2 className="h-8 w-8 text-cyber-blue" />,
    skills: ["Full-stack Development", "Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  {
    title: "Cybersecurity",
    icon: <Lock className="h-8 w-8 text-red-500" />,
    skills: ["Penetration Testing", "Secure Coding (OWASP)", "Network Security", "Ethical Hacking", "Cryptography"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="w-full py-20">
      <SectionHeading kicker="What I work with" title="Skills" accent="blue" />

      <div className="grid gap-6 md:grid-cols-3">
        {skillCategories.map((category, index) => (
          <Reveal key={category.title} delay={index * 0.08} className="h-full">
            <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]">
              <div className="mb-6 transition-transform duration-300 group-hover:scale-110">
                {category.icon}
              </div>
              <h3 className="mb-6 text-xl font-bold text-white">{category.title}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-gray-400">
                    <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Skills;
