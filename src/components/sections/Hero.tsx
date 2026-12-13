"use client";

import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TypewriterText = ({ text }: { text: string }) => {
  const reduce = useReducedMotion();
  const [displayText, setDisplayText] = useState(reduce ? text : "");
  const [currentIndex, setCurrentIndex] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text]);

  return <span>{displayText}</span>;
};

const Hero = () => {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-6"
      >
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyber-orange">
          AI Developer | Front-end Developer | Security Testing
        </h2>

        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl">
          <span className="block text-white">
            <TypewriterText text="Taher Wael:" />
          </span>
          <motion.span
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="block bg-gradient-to-r from-cyber-orange via-white to-cyber-blue bg-clip-text text-transparent"
          >
            Engineering the Future
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="block text-white"
          >
            of AI &amp; Security
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mx-auto max-w-2xl text-lg text-gray-400 md:text-xl"
        >
          I build web and mobile apps with AI features, and I test them for security holes. AI student at
          Delta University.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-[0.18em] text-gray-500"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-cyber-blue" />
            Mansoura, Egypt
          </span>
          <span className="hidden h-3 w-px bg-white/15 sm:block" />
          <span>Faculty of AI, Delta University</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15 }}
          className="flex flex-wrap justify-center gap-4 pt-6"
        >
          <a
            href="#projects"
            data-cursor="Go"
            className="rounded-full bg-cyber-orange px-8 py-3 font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(255,107,0,0.4)]"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10"
          >
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <Reveal delay={1.3} className="absolute bottom-10">
        <div className="h-12 w-6 rounded-full border-2 border-white/20 p-1">
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-2 w-full rounded-full bg-cyber-orange"
          />
        </div>
      </Reveal>
    </section>
  );
};

export default Hero;
