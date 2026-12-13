import React from "react";

/** Fixed, very slowly drifting gradient field plus a dot grid. Purely decorative. */
export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="ambient-blob ambient-a -left-[18%] -top-[18%] h-[52vw] w-[52vw] bg-cyber-orange/25" />
      <div className="ambient-blob ambient-b -right-[20%] top-[8%] h-[46vw] w-[46vw] bg-cyber-blue/20" />
      <div className="ambient-blob ambient-c bottom-[-22%] left-[12%] h-[50vw] w-[50vw] bg-indigo-500/20" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_35%,#060b16_88%)]" />
    </div>
  );
}
