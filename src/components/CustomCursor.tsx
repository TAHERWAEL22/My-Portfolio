"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Mode = "idle" | "link" | "label";

/**
 * Desktop-only cursor: a tight dot plus a ring that trails behind it.
 * Over links and buttons the ring grows; over anything marked with
 * data-cursor="..." it becomes a filled pill carrying that label.
 * Skipped entirely for touch pointers and for reduced-motion users.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const ringX = useSpring(x, { stiffness: 300, damping: 26, mass: 0.35 });
  const ringY = useSpring(y, { stiffness: 300, damping: 26, mass: 0.35 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    const root = document.documentElement;
    root.classList.add("cursor-hidden");
    setEnabled(true);

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target as Element | null;

      // A labelled zone wins over the link or button inside it.
      const labelled = target?.closest?.("[data-cursor]") as HTMLElement | null;
      const custom = labelled?.getAttribute("data-cursor");
      if (custom && custom !== "true") {
        setMode("label");
        setLabel(custom);
        return;
      }

      if (target?.closest?.("a, button")) {
        setMode("link");
        setLabel("");
        return;
      }

      setMode("idle");
      setLabel("");
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.classList.remove("cursor-hidden");
    };
  }, [x, y]);

  if (!enabled) return null;

  const isLabel = mode === "label";

  return (
    <div
      aria-hidden
      data-custom-cursor
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 200ms" }}
    >
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </motion.div>

      <motion.div className="absolute left-0 top-0" style={{ x: ringX, y: ringY }}>
        <motion.div
          className="flex items-center justify-center rounded-full border"
          style={{ x: "-50%", y: "-50%" }}
          animate={{
            width: isLabel ? 78 : mode === "link" ? 54 : 34,
            height: isLabel ? 30 : mode === "link" ? 54 : 34,
            backgroundColor: isLabel ? "rgba(255,107,0,0.95)" : "rgba(255,255,255,0)",
            borderColor: isLabel ? "rgba(255,107,0,0)" : "rgba(255,255,255,0.45)",
            scale: pressed ? 0.86 : 1,
          }}
          transition={{ type: "spring", stiffness: 340, damping: 24 }}
        >
          {isLabel ? (
            <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.12em] text-white">
              {label}
            </span>
          ) : null}
        </motion.div>
      </motion.div>
    </div>
  );
}
