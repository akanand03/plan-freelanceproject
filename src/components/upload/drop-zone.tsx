"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FolderOpen, Sparkles, UploadCloud } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/utils";
import { mockPageCount, pickMockName } from "@/lib/agent-simulation";
import type { UploadedDoc } from "@/types/agent";
import { FileChip } from "@/components/upload/file-chip";

interface DropZoneProps {
  onFilesReady: (docs: UploadedDoc[]) => void;
}

type SubPhase = "idle" | "dragging" | "scanning";

export function DropZone({ onFilesReady }: DropZoneProps) {
  const [subPhase, setSubPhase] = useState<SubPhase>("idle");
  const [docs, setDocs] = useState<UploadedDoc[]>([]);
  const dragCounter = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);

  function processFiles(fileList: FileList) {
    const files = Array.from(fileList).filter(
      (file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
    );

    if (files.length === 0) {
      toast.error("Only PDF files are supported", {
        description: "Drop drawings, specs, or addenda as PDFs.",
      });
      return;
    }

    const nextDocs: UploadedDoc[] = files.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      sizeLabel: formatBytes(file.size),
      pages: mockPageCount(),
    }));

    beginScan(nextDocs);
  }

  function loadSampleDocuments() {
    const nextDocs: UploadedDoc[] = Array.from({ length: 4 }).map((_, index) => ({
      id: crypto.randomUUID(),
      name: `${pickMockName(index)}.pdf`,
      sizeLabel: `${(2 + Math.random() * 6).toFixed(1)} MB`,
      pages: mockPageCount(),
    }));

    beginScan(nextDocs);
  }

  function beginScan(nextDocs: UploadedDoc[]) {
    setDocs(nextDocs);
    setSubPhase("scanning");
    window.setTimeout(() => onFilesReady(nextDocs), 1100);
  }

  function handleDragEnter(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragCounter.current += 1;
    setSubPhase((prev) => (prev === "scanning" ? prev : "dragging"));
  }

  function handleDragLeave(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragCounter.current -= 1;
    if (dragCounter.current <= 0) {
      dragCounter.current = 0;
      setSubPhase((prev) => (prev === "scanning" ? prev : "idle"));
    }
  }

  function handleDragOver(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragCounter.current = 0;
    if (subPhase === "scanning") return;
    processFiles(event.dataTransfer.files);
  }

  const isDragging = subPhase === "dragging";
  const isScanning = subPhase === "scanning";

  return (
    <div
      data-dropzone
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="relative"
    >
      <motion.div
        animate={{
          scale: isDragging ? 1.015 : 1,
          borderColor: isDragging ? "rgba(56,189,248,0.6)" : "rgba(255,255,255,0.14)",
          backgroundColor: isDragging ? "rgba(56,189,248,0.06)" : "rgba(255,255,255,0.03)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="relative flex min-h-[440px] flex-col items-center justify-center gap-6 overflow-hidden rounded-3xl border-2 border-dashed p-10 text-center backdrop-blur-2xl sm:min-h-[520px] sm:p-16"
        style={{
          boxShadow: isDragging
            ? "0 0 0 1px rgba(56,189,248,0.2), 0 30px 80px -20px rgba(56,189,248,0.35)"
            : "0 30px 80px -40px rgba(0,0,0,0.6)",
        }}
      >
        <AnimatePresence mode="wait">
          {!isScanning ? (
            <motion.div
              key="prompt"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center gap-6"
            >
              <motion.div
                animate={
                  isDragging
                    ? { y: [0, -14, 0], scale: 1.1 }
                    : { y: [0, -10, 0], scale: 1 }
                }
                transition={{
                  duration: isDragging ? 1.1 : 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex size-20 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-[0_0_40px_-8px_rgba(56,189,248,0.6)]"
              >
                <UploadCloud className="size-9" />
              </motion.div>

              <div className="flex flex-col items-center gap-2">
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {isDragging ? "Release to begin" : "Drop your project documents"}
                </h2>
                <p className="max-w-sm text-sm text-white/50 sm:text-base">
                  Drawings, specs, and addenda — PDF only. Project Atlas starts reading
                  the moment they land.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button
                  size="lg"
                  className="gap-2 bg-white text-black hover:bg-white/85"
                  onClick={() => inputRef.current?.click()}
                >
                  <FolderOpen className="size-4" />
                  Browse files
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white/15 bg-white/5 text-white hover:bg-white/10"
                  onClick={loadSampleDocuments}
                >
                  <Sparkles className="size-4" />
                  Try sample documents
                </Button>
              </div>

              <input
                ref={inputRef}
                type="file"
                accept="application/pdf"
                multiple
                className="hidden"
                onChange={(event) => {
                  if (event.target.files) processFiles(event.target.files);
                  event.target.value = "";
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="scanning"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="flex max-w-lg flex-wrap items-center justify-center gap-2">
                {docs.map((doc) => (
                  <FileChip key={doc.id} doc={doc} />
                ))}
              </div>

              <div className="flex items-center gap-2 text-sm text-cyan-200/80">
                <span>Analyzing {docs.length} document{docs.length === 1 ? "" : "s"}</span>
                <span className="flex gap-0.5">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="size-1 rounded-full bg-cyan-300"
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
