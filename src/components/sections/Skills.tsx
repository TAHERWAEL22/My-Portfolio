"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, Code2, Lock } from "lucide-react";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    icon: <Brain className="h-8 w-8 text-cyber-orange" />,
    skills: ["Gemini API", "Large Language Models (LLMs)", "n8n Automation", "TensorFlow", "NLP"],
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
    <section id="skills" className="w-full py-24">
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Expertise</h2>
        <div className="mt-2 h-1 w-20 bg-cyber-blue" />
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/5 p-8 transition-all hover:border-white/20"
          >
            <div className="mb-6">{category.icon}</div>
            <h3 className="mb-6 text-xl font-bold text-white">{category.title}</h3>
            <ul className="space-y-3">
              {category.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-3 text-gray-400">
                  <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
