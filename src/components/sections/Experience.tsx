"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const items = [
  {
    type: "education",
    title: "Undergraduate degree, in progress",
    institution: "Faculty of Artificial Intelligence, Delta University",
    description:
      "Studying machine learning, deep learning and cryptography at the Faculty of Artificial Intelligence.",
    icon: <GraduationCap className="h-6 w-6" />,
  },
];

const Experience = () => {
  return (
    <section id="education" className="w-full py-20">
      <SectionHeading kicker="Where I study" title="Education" />

      <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-cyber-orange before:via-cyber-blue before:to-transparent md:before:mx-auto">
        {items.map((item) => (
          <Reveal key={item.title} y={32}>
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse">
              <div className="absolute left-5 h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_white] md:left-1/2" />

              <div className="ml-12 w-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06] md:ml-0 md:w-[45%]">
                <div className="mb-4 flex items-center gap-4 text-cyber-orange">
                  {item.icon}
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                    {item.type}
                  </span>
                </div>
                <h3 className="mb-1 text-xl font-bold text-white">{item.title}</h3>
                <p className="mb-4 font-medium text-cyber-blue">{item.institution}</p>
                <p className="text-sm leading-relaxed text-gray-400">{item.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Experience;
