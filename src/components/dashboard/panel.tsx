"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface PanelProps {
  title: string;
  icon: LucideIcon;
  action?: ReactNode;
  index?: number;
  className?: string;
  children: ReactNode;
}

export function Panel({ title, icon: Icon, action, index = 0, className, children }: PanelProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      className={cn(
        "flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl",
        className
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/40">
          <Icon className="size-3.5" />
          {title}
        </div>
        {action}
      </div>
      {children}
    </motion.section>
  );
}
