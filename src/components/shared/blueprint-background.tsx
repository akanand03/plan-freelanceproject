"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

export function BlueprintBackground() {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    ref.current?.style.setProperty("--spot-x", `${x}%`);
    ref.current?.style.setProperty("--spot-y", `${y}%`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className="pointer-events-auto absolute inset-0 overflow-hidden bg-[#05070d]"
    >
      <svg className="absolute inset-0 h-full w-full opacity-[0.18]" aria-hidden>
        <defs>
          <pattern id="blueprint-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1"
            />
          </pattern>
          <pattern id="blueprint-grid-major" width="192" height="192" patternUnits="userSpaceOnUse">
            <path
              d="M 192 0 L 0 0 0 192"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
        <rect width="100%" height="100%" fill="url(#blueprint-grid-major)" />
      </svg>

      <div
        className="pointer-events-none absolute inset-0 transition-[background] duration-300"
        style={{
          background:
            "radial-gradient(circle at var(--spot-x, 50%) var(--spot-y, 20%), rgba(56,189,248,0.16), transparent 45%)",
        }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent"
        animate={{ y: ["-10%", "110%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#05070d_85%)]" />
    </div>
  );
}
