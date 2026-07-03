"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

import { BlueprintBackground } from "@/components/shared/blueprint-background";

export function AppCanvas({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="dark relative isolate min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#05070d]">
      <BlueprintBackground />

      <div className="relative z-10 flex min-h-[calc(100vh-4rem)] flex-col">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
