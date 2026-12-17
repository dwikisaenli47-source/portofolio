import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "@phosphor-icons/react";
import type { CompletedProject } from "../../data/projects";
import { setLenisPaused } from "../../lib/scrollStore";

interface ProjectModalProps {
  project: CompletedProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    setLenisPaused(true);
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      setLenisPaused(false);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasExternalLinks = Boolean(project.demoUrl || project.repoUrl);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/20 bg-[#0D0D0D] text-[#F4F4F2]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/12 bg-[#0D0D0D]/95 px-6 py-4">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#A3A3A0]">
            <span className="text-[#FF3B00]">{project.index}</span>
            <span>{project.category}</span>
            <span aria-hidden="true">/</span>
            <span>{project.year}</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/15 text-[#F4F4F2] transition-colors hover:border-[#FF3B00] hover:text-[#FF3B00]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="aspect-video w-full border-b border-white/12 bg-[#141416]">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h2
              id="project-modal-title"
              className="font-display text-3xl font-bold tracking-tight text-[#F4F4F2] sm:text-4xl"
            >
              {project.title}
            </h2>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#FF3B00]">
              {project.role} · {project.metrics}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#A3A3A0] sm:text-base">
            {project.description}
          </p>

          <div className="border-t border-white/12 pt-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#F4F4F2]">
              Fitur Utama Terverifikasi
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#A3A3A0]">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF3B00]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/12 pt-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#F4F4F2]">
              Tech Stack
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="border border-white/15 bg-[#161618] px-3 py-1 font-mono text-xs text-[#F4F4F2]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {hasExternalLinks && (
            <div className="flex flex-wrap justify-end gap-3 border-t border-white/12 pt-5">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#FF3B00] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0D0D0D]"
                >
                  Live Demo
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F4F4F2] hover:border-[#FF3B00]"
                >
                  Repository
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
