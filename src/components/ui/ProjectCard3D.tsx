import { useRef, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import type { CompletedProject } from "../../data/projects";
import { ShaderImageCanvas } from "../canvas/ShaderImageCanvas";

interface ProjectCard3DProps {
  project: CompletedProject;
  stackIndex: number;
  onSelect: (project: CompletedProject, triggerEl: HTMLElement | null) => void;
}

export function ProjectCard3D({ project, stackIndex, onSelect }: ProjectCard3DProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 6).toFixed(2)),
      ry: Number((nx * 7).toFixed(2)),
    });
  };

  const resetTilt = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <article
      style={{ zIndex: 20 + stackIndex }}
      className="project-stack-slide relative overflow-x-clip border-t border-white/15 bg-[#0D0D0D] py-14 shadow-[0_-24px_60px_rgba(0,0,0,0.65)] lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20"
    >
      <div className="project-card-inner relative w-full">
        {/* Giant background editorial typography for layered parallax */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden select-none"
        >
          <p className="project-parallax-title whitespace-nowrap font-display text-[15vw] font-black uppercase leading-none tracking-tighter text-white/[0.04] sm:text-[11vw]">
            {project.title}
          </p>
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-xs tracking-[0.18em] text-[#FF3B00]">
                {project.index}
              </span>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F2] sm:text-4xl">
                {project.title}
              </h3>
            </div>
            <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.14em] text-[#A3A3A0]">
              <span>{project.category}</span>
              <span aria-hidden="true">/</span>
              <span>{project.year}</span>
            </div>
          </div>

          {/* GSAP targets .project-card-frame so pointer 3D tilt transform on <button> never conflicts */}
          <div className="project-card-frame mx-auto max-w-3xl xl:max-w-4xl" style={{ perspective: "1200px" }}>
            <button
              ref={buttonRef}
              type="button"
              onClick={() => onSelect(project, buttonRef.current)}
              onMouseEnter={() => setHovered(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
              className="group relative block w-full cursor-pointer border border-white/15 bg-[#121214] text-left transition-transform duration-200 ease-out"
            >
              <div className="aspect-video w-full overflow-hidden lg:max-h-[46vh]">
                <ShaderImageCanvas
                  src={project.image}
                  alt={project.imageAlt}
                  mode="card"
                  hovered={hovered}
                  className="h-full w-full"
                />
              </div>

              <div className="grid gap-4 border-t border-white/12 bg-[#0D0D0D] p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
                <div className="space-y-2">
                  <p className="text-sm leading-relaxed text-[#A3A3A0]">{project.summary}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="border border-white/12 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F4F4F2]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 self-start bg-[#F4F4F2] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] transition-colors group-hover:bg-[#FF3B00]">
                  Inspect Case
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
