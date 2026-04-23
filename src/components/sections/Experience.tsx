"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const items = [
  {
    type: "education",
    title: "Bachelor's Degree",
    institution: "Faculty of Artificial Intelligence, Delta University",
    description: "Student at the Faculty of Artificial Intelligence, focusing on machine learning, deep learning, and advanced engineering principles.",
    icon: <GraduationCap className="h-6 w-6" />,
  },
  {
    type: "certification",
    title: "Cybersecurity Certification",
    institution: "British University",
    description: "Cybersecurity Certified from the British University, specializing in network security, threat management, and digital forensics.",
    icon: <Award className="h-6 w-6" />,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="w-full py-24">
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Journey</h2>
        <div className="mt-2 h-1 w-20 bg-cyber-orange" />
      </div>

      <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-cyber-orange before:via-cyber-blue before:to-transparent md:before:mx-auto">
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse"
          >
            {/* Dot */}
            <div className="absolute left-5 h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_white] md:left-1/2" />

            {/* Content */}
            <div className="ml-12 w-full rounded-2xl border border-white/10 bg-white/5 p-8 md:ml-0 md:w-[45%] transition-all hover:bg-white/10">
              <div className="mb-4 flex items-center gap-4 text-cyber-orange">
                {item.icon}
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  {item.type}
                </span>
              </div>
              <h3 className="mb-1 text-xl font-bold text-white">{item.title}</h3>
              <p className="mb-4 font-medium text-cyber-blue">{item.institution}</p>
              <p className="text-sm leading-relaxed text-gray-400">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
