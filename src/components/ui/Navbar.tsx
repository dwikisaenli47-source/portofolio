import { useState } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { profile } from "../../data/profile";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#works", label: "Works" },
  { href: "#progress", label: "On Progress" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-[60] border-b border-white/12 bg-[#0D0D0D]/92 backdrop-blur-sm">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#hero"
          className="font-display text-base font-extrabold tracking-tight text-[#F4F4F2]"
        >
          {profile.initials}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-[0.14em] text-[#A3A3A0] transition-colors hover:text-[#F4F4F2]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#FF3B00] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] transition-opacity hover:opacity-90"
          >
            Let&apos;s Talk
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F4F4F2] md:hidden"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <List size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/12 bg-[#0D0D0D] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F4F2]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
