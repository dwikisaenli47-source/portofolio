import { useState } from "react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { CaretDown } from "@phosphor-icons/react";
import type { OnProgressProject } from "../../data/projects";

interface ProgressAccordionProps {
  items: OnProgressProject[];
}

export function ProgressAccordion({ items }: ProgressAccordionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
    window.setTimeout(() => ScrollTrigger.refresh(), 320);
  };

  const markFailed = (id: string) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <div className="divide-y divide-white/12 border-y border-white/12">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `progress-panel-${item.id}`;
        const buttonId = `progress-trigger-${item.id}`;

        return (
          <div key={item.id} className="progress-row bg-[#0D0D0D]">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => handleToggle(item.id)}
              className="grid w-full cursor-pointer gap-4 px-2 py-7 text-left transition-colors hover:bg-white/[0.02] sm:grid-cols-[72px_1fr_220px_40px] sm:items-center sm:px-4"
            >
              <span className="font-mono text-xs tracking-[0.18em] text-[#FF3B00]">
                {item.index}
              </span>

              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F2] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-[#A3A3A0]">{item.summary}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
                  <span className="text-[#FF3B00]">{item.status}</span>
                  <span className="text-[#F4F4F2]">{item.progress}%</span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={item.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Progres ${item.title}`}
                  className="h-1.5 w-full overflow-hidden bg-white/12"
                >
                  <div
                    className="progress-bar-fill h-full bg-[#FF3B00]"
                    style={{
                      width: `${item.progress}%`,
                      transformOrigin: "left center",
                    }}
                  />
                </div>
              </div>

              <span className="justify-self-end text-[#F4F4F2]">
                <CaretDown
                  size={20}
                  aria-hidden="true"
                  className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-[#FF3B00]" : ""}`}
                />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-8 border-t border-white/10 bg-[#121214] px-4 py-8 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
                  <div className="space-y-5">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF3B00]">
                        Arsitektur &amp; Progres Saat Ini
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#F4F4F2]">
                        {item.description}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A3A3A0]">
                        Tantangan Teknis Utama
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#A3A3A0]">
                        {item.challenges}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="border border-white/14 bg-[#0D0D0D] px-3 py-1 font-mono text-xs text-[#F4F4F2]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 font-mono text-xs text-[#A3A3A0]">
                      <span>Target Rilis: {item.targetRelease}</span>
                      <span className="text-[#FF3B00]">{item.status}</span>
                    </div>
                  </div>

                  <div className="border border-white/15 bg-[#0D0D0D]">
                    <div className="aspect-video w-full overflow-hidden">
                      {failedIds[item.id] ? (
                        <div className="flex h-full w-full flex-col justify-between bg-[#121214] p-5">
                          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF3B00]">
                            {item.index} · {item.status}
                          </span>
                          <div>
                            <p className="font-display text-xl font-bold text-[#F4F4F2]">
                              {item.title}
                            </p>
                            <p className="mt-1 font-mono text-xs text-[#A3A3A0]">
                              {item.tech.join(" · ")}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          decoding="async"
                          onError={() => markFailed(item.id)}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
