import React from "react";
import { Reveal, RevealWords } from "./Reveal";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  blurb?: string;
  accent?: "orange" | "blue";
  align?: "left" | "center";
};

export default function SectionHeading({
  kicker,
  title,
  blurb,
  accent = "orange",
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <Reveal>
        <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-gray-500">{kicker}</p>
      </Reveal>
      <RevealWords
        text={title}
        delay={0.05}
        className="mt-3 block text-3xl font-bold tracking-tight text-white sm:text-4xl"
      />
      <Reveal delay={0.1}>
        <div
          className={`mt-4 h-[3px] w-14 rounded-full ${centered ? "mx-auto" : ""} ${
            accent === "blue" ? "bg-cyber-blue" : "bg-cyber-orange"
          }`}
        />
      </Reveal>
      {blurb ? (
        <Reveal delay={0.14}>
          <p className={`mt-4 text-sm leading-relaxed text-gray-400 ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
            {blurb}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
