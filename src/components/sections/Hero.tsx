"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const TypewriterText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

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
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyber-orange/10 blur-[120px]" />
      <div className="absolute top-1/4 right-1/4 -z-10 h-[300px] w-[300px] rounded-full bg-cyber-blue/10 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-6"
      >
        <h2 className="text-sm font-semibold tracking-[0.2em] text-cyber-orange uppercase">
          AI Engineer | Front-end Developer | Cybersecurity
        </h2>
        
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl">
          <span className="block text-white">
            <TypewriterText text="Taher Wael:" />
          </span>
          <span className="bg-gradient-to-r from-cyber-orange via-white to-cyber-blue bg-clip-text text-transparent">
            Engineering the Future
          </span>
          <span className="block text-white">of AI & Security</span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-gray-400 md:text-xl">
          Building secure, intelligent, and high-performance digital experiences with a focus on cutting-edge AI integration and robust security protocols.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-8">
          <a href="#projects" className="rounded-full bg-cyber-orange px-8 py-3 font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(255,107,0,0.4)]">
            View Projects
          </a>
          <a href="#contact" className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10">
            Contact Me
          </a>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10"
      >
        <div className="h-12 w-6 rounded-full border-2 border-white/20 p-1">
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-2 w-full rounded-full bg-cyber-orange"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
