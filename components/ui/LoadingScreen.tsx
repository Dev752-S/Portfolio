"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cleanup = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timerRef.current) clearTimeout(timerRef.current);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        // Smooth eased curve
        let inc: number;
        if (prev < 20) inc = 1.5;
        else if (prev < 50) inc = 2.8;
        else if (prev < 80) inc = 2.2;
        else if (prev < 95) inc = 1.2;
        else inc = 0.6;
        return Math.min(prev + inc, 100);
      });
    }, 30);

    timerRef.current = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = "";
      }, 500);
    }, 2000);

    return cleanup;
  }, [cleanup]);

  // Shield path for SVG
  const shieldPath = "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z";
  // Total path length (approximate for this shield)
  const pathLength = 65;
  const strokeOffset = pathLength - (pathLength * progress) / 100;

  // Shield SVG size
  const iconSize = 280;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ backgroundColor: "var(--color-bg-primary, #faf9f7)" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          aria-label="Loading"
        >
          {/* Blueprint grid — same as portfolio body::before */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: [
                "linear-gradient(var(--grid-color, rgba(37,99,235,0.06)) 1px, transparent 1px)",
                "linear-gradient(90deg, var(--grid-color, rgba(37,99,235,0.06)) 1px, transparent 1px)",
                "linear-gradient(var(--grid-color-strong, rgba(37,99,235,0.1)) 1px, transparent 1px)",
                "linear-gradient(90deg, var(--grid-color-strong, rgba(37,99,235,0.1)) 1px, transparent 1px)",
              ].join(", "),
              backgroundSize: "20px 20px, 20px 20px, 100px 100px, 100px 100px",
              pointerEvents: "none",
              opacity: 0.6,
            }}
          />

          <div
            className="relative flex items-center justify-center"
            style={{ width: iconSize + 40, height: iconSize + 40 }}
          >
            {/* Outlined shield (base) */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="absolute"
              style={{ width: iconSize, height: iconSize }}
              aria-hidden="true"
            >
              <path
                d={shieldPath}
                stroke="var(--color-border, rgba(10,10,10,0.1))"
                strokeWidth="0.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>

            {/* Filled shield via clip-path (bottom-to-top fill) */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="absolute"
              style={{
                width: iconSize,
                height: iconSize,
                clipPath: `inset(${100 - progress}% 0 0 0)`,
                transition: "clip-path 0.06s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              aria-hidden="true"
            >
              <path
                d={shieldPath}
                fill="var(--color-accent, #2563eb)"
                fillOpacity={0.08}
                stroke="var(--color-accent, #2563eb)"
                strokeWidth="0.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Stroke-draw shield outline (animated) */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="absolute"
              style={{ width: iconSize, height: iconSize }}
              aria-hidden="true"
            >
              <path
                d={shieldPath}
                fill="none"
                stroke="var(--color-accent, #2563eb)"
                strokeWidth="0.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={pathLength}
                strokeDashoffset={strokeOffset}
                style={{ transition: "stroke-dashoffset 0.06s cubic-bezier(0.4, 0, 0.2, 1)" }}
              />
            </svg>

            {/* Percentage counter */}
            <span
              className="relative z-10 font-mono font-bold tabular-nums"
              style={{
                fontSize: "3.5rem",
                color: "var(--color-accent, #2563eb)",
                letterSpacing: "0.04em",
              }}
            >
              {Math.round(progress)}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

