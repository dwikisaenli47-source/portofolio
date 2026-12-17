import { useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "./data/profile";
import { completedProjects, onProgressProjects, type CompletedProject } from "./data/projects";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { ShaderImageCanvas } from "./components/canvas/ShaderImageCanvas";
import { Navbar } from "./components/ui/Navbar";
import { SignatureSvg } from "./components/ui/SignatureSvg";
import { LiveClock } from "./components/ui/LiveClock";
import { ProjectCard3D } from "./components/ui/ProjectCard3D";
import { ProjectModal } from "./components/ui/ProjectModal";
import { ProgressAccordion } from "./components/ui/ProgressAccordion";
import { ContactSection } from "./components/ui/ContactSection";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useSmoothScroll();

  const rootRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<CompletedProject | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Universal editorial micro-animations (respected on both mobile & desktop)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Hero: crisp masked headline reveal + handwritten SVG signature draw-in
        gsap.from(".hero-mask-item", {
          yPercent: 105,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "expo.out",
          clearProps: "transform",
        });

        gsap.utils.toArray<SVGPathElement>(".hero-signature-path").forEach((path, i) => {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: i === 0 ? 1.15 : 0.65,
            delay: 0.42 + i * 0.35,
            ease: "power2.inOut",
          });
        });

        gsap.to(".hero-bg-parallax", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-curtain-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // 2. Section 2 (#about): masked text reveal, portrait clip/scale, and stat counters
        gsap.from(".about-mask-item", {
          yPercent: 105,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".about-curtain-section",
            start: "top 75%",
            once: true,
          },
        });

        gsap.fromTo(
          ".about-portrait-reveal",
          { clipPath: "inset(14% 0% 0% 0%)", scale: 1.08 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "clipPath,transform",
            scrollTrigger: {
              trigger: ".about-curtain-section",
              start: "top 72%",
              once: true,
            },
          }
        );

        gsap.from(".about-stat", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".about-stats-row",
            start: "top 88%",
            once: true,
          },
        });

        gsap.utils.toArray<HTMLElement>(".about-stat-value").forEach((el) => {
          const target = Number(el.dataset.target ?? "0");
          const padZero = el.dataset.pad === "true";
          const suffix = el.dataset.suffix ?? "";
          const counter = { val: 0 };

          gsap.to(counter, {
            val: target,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".about-stats-row",
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              const rounded = Math.round(counter.val);
              const text = padZero ? String(rounded).padStart(2, "0") : String(rounded);
              el.textContent = `${text}${suffix}`;
            },
          });
        });

        // 3. Section 3 (#works): Off-White intro reveal + per-card layered parallax
        gsap.from(".works-header-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".works-intro-slide",
            start: "top 78%",
            once: true,
          },
        });

        const projectSlides = gsap.utils.toArray<HTMLElement>(".project-stack-slide");
        projectSlides.forEach((slide) => {
          const title = slide.querySelector<HTMLElement>(".project-parallax-title");
          const frame = slide.querySelector<HTMLElement>(".project-card-frame");

          if (title) {
            gsap.fromTo(
              title,
              { xPercent: -8, yPercent: -8 },
              {
                xPercent: 10,
                yPercent: 8,
                ease: "none",
                scrollTrigger: {
                  trigger: slide,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }

          if (frame) {
            gsap.fromTo(
              frame,
              { clipPath: "inset(8% 0% 0% 0%)", scale: 0.96, opacity: 0.3 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                opacity: 1,
                duration: 0.85,
                ease: "power3.out",
                clearProps: "clipPath",
                scrollTrigger: {
                  trigger: slide,
                  start: "top 82%",
                  once: true,
                },
              }
            );

            gsap.fromTo(
              frame,
              { y: 20 },
              {
                y: -20,
                ease: "none",
                scrollTrigger: {
                  trigger: slide,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });

        // 4. Section 4 (#progress): staggered accordion entrance & GPU scaleX bar fill
        gsap.from(".progress-row", {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".progress-curtain-section",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".progress-bar-fill", {
          scaleX: 0,
          duration: 1.0,
          stagger: 0.16,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".progress-curtain-section",
            start: "top 75%",
            once: true,
          },
        });

        // 5. Section 5 (#contact): editorial reveal
        gsap.from(".contact-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".contact-curtain-anchor",
            start: "top 80%",
            once: true,
          },
        });
      });

      // Desktop sticky curtain depth: receding scale & darken when the next slide covers it
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-curtain-inner", {
          scale: 0.96,
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-curtain-section",
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });

        gsap.to(".about-curtain-inner", {
          scale: 0.96,
          opacity: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: ".works-curtain-section",
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });

        gsap.to(".works-intro-inner", {
          scale: 0.96,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: ".project-stack-slide",
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });

        const slides = gsap.utils.toArray<HTMLElement>(".project-stack-slide");
        slides.forEach((slide, idx) => {
          const inner = slide.querySelector<HTMLElement>(".project-card-inner");
          const nextCurtain = slides[idx + 1] ?? document.querySelector(".progress-curtain-section");
          if (!inner || !nextCurtain) return;

          gsap.to(inner, {
            scale: 0.95,
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: nextCurtain,
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          });
        });

        gsap.to(".progress-curtain-inner", {
          scale: 0.97,
          opacity: 0.65,
          ease: "none",
          scrollTrigger: {
            trigger: ".contact-curtain-anchor",
            start: "top bottom",
            end: "top 35%",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const handleOpenProject = (project: CompletedProject, triggerEl: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl;
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0D0D0D] text-[#F4F4F2]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-[#FF3B00] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#0D0D0D]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="relative">
        {/* Non-sticky anchor sentinel keeps bi-directional Lenis anchor scroll reliable */}
        <div id="hero" className="h-0" aria-hidden="true" />

        {/* SECTION 1: HERO (Sticky Base Curtain) */}
        <section className="hero-curtain-section relative z-10 flex min-h-screen flex-col justify-between overflow-hidden bg-[#0D0D0D] pt-16 lg:sticky lg:top-0">
          <div className="hero-bg-parallax absolute inset-0 z-0 scale-110">
            <ShaderImageCanvas
              src={profile.assets.heroBg}
              alt={`Latar editorial ${profile.name}`}
              mode="hero"
              objectPositionY={0.78}
              className="h-full w-full"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/80 via-[#0D0D0D]/45 to-[#0D0D0D]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/85 via-transparent to-[#0D0D0D]/85"
            />
          </div>

          <div className="hero-curtain-inner relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pt-10 pb-8 sm:px-8 sm:pt-14">
            <div>
              <div className="overflow-hidden">
                <p className="hero-mask-item mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#FF3B00]">
                  01 / {profile.role}
                </p>
              </div>
              <h1 className="font-display text-[13vw] font-black uppercase leading-[0.86] tracking-tighter text-[#F4F4F2] sm:text-[9.5vw] xl:text-[8.8rem]">
                <span className="block overflow-hidden">
                  <span className="hero-mask-item block">{profile.firstName}</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-mask-item block">{profile.lastName}</span>
                </span>
              </h1>
            </div>

            <div className="my-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div className="overflow-hidden">
                <p className="hero-mask-item max-w-md border-l-2 border-[#FF3B00] pl-4 text-base leading-relaxed text-[#F4F4F2] sm:text-lg">
                  {profile.manifesto}
                </p>
              </div>

              <div className="overflow-hidden">
                <div className="hero-mask-item flex items-end gap-5 border border-white/15 bg-[#0D0D0D]/88 p-4 sm:p-5">
                  <img
                    src={profile.assets.avatar}
                    alt={`Avatar ${profile.name}`}
                    className="h-20 w-16 shrink-0 border border-white/20 object-cover object-top"
                  />
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF3B00]">
                      CURRENT STATUS
                    </p>
                    <p className="max-w-[230px] text-xs leading-relaxed text-[#F4F4F2]">
                      {profile.currentStatus}
                    </p>
                    <SignatureSvg className="h-9 w-28" />
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Footer Bar */}
            <div className="overflow-hidden border-t border-white/15 pt-6">
              <div className="hero-mask-item grid gap-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
                {profile.capabilities.map((cap) => (
                  <div key={cap.index} className="space-y-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A3A0]">
                      <span className="mr-2 text-[#FF3B00]">{cap.index}</span>
                      {cap.title}
                    </p>
                    <p className="text-xs leading-relaxed text-[#F4F4F2]/85">{cap.detail}</p>
                  </div>
                ))}
                <LiveClock />
              </div>
            </div>
          </div>
        </section>

        <div id="about" className="h-0" aria-hidden="true" />

        {/* SECTION 2: STATEMENT, MOTTO & CURRENT STATUS (Orange Curtain Slide) */}
        <section className="about-curtain-section relative z-20 border-t border-white/30 bg-[#FF3B00] text-[#0D0D0D] shadow-[0_-24px_60px_rgba(0,0,0,0.55)] lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center">
          <div className="about-curtain-inner mx-auto grid w-full max-w-[1440px] lg:grid-cols-[1.25fr_0.75fr]">
            <div className="flex flex-col justify-between gap-12 border-b border-white/25 px-5 py-16 sm:px-8 sm:py-20 lg:border-r lg:border-b-0">
              <div className="space-y-6">
                <div className="overflow-hidden">
                  <p className="about-mask-item font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0D0D0D]">
                    {profile.statementEyebrow}
                  </p>
                </div>
                <h2 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tighter text-[#F4F4F2] sm:text-7xl">
                  {profile.statementHeadlineLines.map((line) => (
                    <span key={line} className="block overflow-hidden">
                      <span className="about-mask-item block">{line}</span>
                    </span>
                  ))}
                </h2>
                <div className="overflow-hidden">
                  <p className="about-mask-item max-w-2xl text-base font-medium leading-relaxed text-[#0D0D0D] sm:text-xl">
                    {profile.statementBody}
                  </p>
                </div>
              </div>

              <div className="about-stats-row grid grid-cols-3 divide-x divide-white/25 border-t border-white/25 pt-8">
                {profile.stats.map((stat) => (
                  <div key={stat.label} className="about-stat px-3 first:pl-0">
                    <p
                      className="about-stat-value font-display text-3xl font-black tracking-tight text-[#F4F4F2] sm:text-5xl"
                      data-target={stat.targetNumber}
                      data-pad={stat.padZero ? "true" : "false"}
                      data-suffix={stat.suffix ?? ""}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0D0D0D]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 px-5 py-14 sm:px-8 sm:py-20">
              <div className="mx-auto w-full max-w-[380px] border border-white/35 bg-[#0D0D0D] p-2 sm:max-w-[400px]">
                <div className="about-portrait-reveal aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={profile.assets.portrait}
                    alt={`Potret editorial ${profile.name}`}
                    decoding="async"
                    className="h-full w-full origin-[50%_72%] scale-[1.12] object-cover object-[50%_75%]"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/25 pt-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0D0D0D]">
                <span>{profile.name}</span>
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </section>

        <div id="works" className="h-0" aria-hidden="true" />

        {/* SECTION 3: COMPLETED PROJECTS SHOWCASE (Off-White Curtain -> Stacked 100vh Project Slides) */}
        <section className="works-curtain-section relative z-30 border-t-2 border-[#0D0D0D] bg-[#0D0D0D] text-[#F4F4F2] shadow-[0_-24px_60px_rgba(0,0,0,0.6)]">
          <div className="works-intro-slide relative z-10 border-b border-black/15 bg-[#F4F4F2] py-20 text-[#0D0D0D] lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center">
            <div className="works-intro-inner mx-auto grid w-full max-w-[1440px] gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="works-header-reveal">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF3B00]">
                  03 / COMPLETED WORKS ({completedProjects.length.toString().padStart(2, "0")})
                </p>
                <h2 className="mt-4 font-display text-5xl font-black uppercase leading-[0.9] tracking-tighter text-[#0D0D0D] sm:text-7xl">
                  SHIPPED SYSTEMS &amp; INTERFACES
                </h2>
              </div>
              <p className="works-header-reveal max-w-md text-sm leading-relaxed text-[#4A4A48] sm:text-base">
                Proyek nyata yang dibangun untuk kebutuhan gudang, konstruksi lapangan, pemindaian
                dokumen offline, hingga simulasi sistem operasi—diawali dengan{" "}
                <strong className="font-semibold text-[#0D0D0D]">Namora Storage</strong>.
              </p>
            </div>
          </div>

          <div className="relative">
            {completedProjects.map((project, idx) => (
              <ProjectCard3D
                key={project.id}
                project={project}
                stackIndex={idx}
                onSelect={handleOpenProject}
              />
            ))}
          </div>
        </section>

        <div id="progress" className="h-0" aria-hidden="true" />

        {/* SECTION 4: CURRENTLY BUILDING / ON PROGRESS (Curtain over 5th Project Slide) */}
        <section className="progress-curtain-section relative z-40 border-t border-white/15 bg-[#0D0D0D] py-24 text-[#F4F4F2] shadow-[0_-24px_60px_rgba(0,0,0,0.75)] sm:py-32">
          <div className="progress-curtain-inner mx-auto max-w-[1440px] px-5 sm:px-8">
            <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF3B00]">
                  04 / CURRENTLY BUILDING
                </p>
                <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.92] tracking-tighter text-[#F4F4F2] sm:text-6xl">
                  ACTIVE R&amp;D &amp; IN PROGRESS
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#A3A3A0]">
                Klik setiap baris untuk memeriksa arsitektur kode, persentase progres, serta
                tantangan teknis yang sedang diselesaikan.
              </p>
            </div>

            <ProgressAccordion items={onProgressProjects} />
          </div>
        </section>

        <div id="contact" className="contact-curtain-anchor h-0" aria-hidden="true" />

        {/* SECTION 5: CONTACT & COMPLETE SOCIAL MEDIA HUB */}
        <ContactSection />
      </main>

      <ProjectModal project={selectedProject} onClose={handleCloseProject} />
    </div>
  );
}
