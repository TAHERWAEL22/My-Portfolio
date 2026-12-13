"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Set on ancestors of 3D content: a filter would flatten the flip cards. */
  noBlur?: boolean;
};

/** Fades, lifts and unblurs its content the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 24, noBlur = false }: RevealProps) {
  const reduce = useReducedMotion();

  const from = reduce ? undefined : noBlur ? { opacity: 0, y } : { opacity: 0, y, filter: "blur(8px)" };
  const to = noBlur ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" };

  return (
    <motion.div
      className={className}
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

type RevealWordsProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
};

/** Reveals a heading word by word as it scrolls into view. */
export function RevealWords({ text, className, delay = 0, stagger = 0.045 }: RevealWordsProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block"
          initial={{ opacity: 0, y: "0.45em", filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: delay + index * stagger, ease: [0.16, 1, 0.3, 1] }}
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}
