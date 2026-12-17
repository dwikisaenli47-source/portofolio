import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { profile } from "../../data/profile";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopyPhone = async () => {
    const value = profile.contact.phone.copyValue;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement("input");
      input.value = value;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleQuickMessage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanEmail || !cleanMessage) return;

    const text = `Halo ${profile.firstName}, saya ${cleanName} (${cleanEmail}).\n\n${cleanMessage}`;
    const url = `${profile.contact.phone.whatsappUrl}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    setSubmitted(true);
    setSenderName("");
    setSenderEmail("");
    setMessage("");
  };

  return (
    <section className="relative z-50 border-t-2 border-[#FF3B00] bg-[#0D0D0D] py-24 text-[#F4F4F2] shadow-[0_-24px_60px_rgba(0,0,0,0.8)] sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="contact-reveal mb-14 grid gap-6 border-b border-white/12 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF3B00]">
              05 / CONTACT &amp; SOCIAL HUB
            </p>
            <h2 className="mt-4 font-display text-5xl font-black uppercase leading-[0.92] tracking-tighter text-[#F4F4F2] sm:text-7xl">
              LET&apos;S BUILD SOMETHING SOLID.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#A3A3A0] sm:text-base">
            Terbuka untuk kolaborasi pengembangan aplikasi Android/Web, sistem interaktif Three.js /
            R3F, maupun diskusi teknis. Hubungi langsung lewat kanal di bawah.
          </p>
        </div>

        <div className="contact-reveal grid gap-px border border-white/12 bg-white/12 lg:grid-cols-3">
          {/* LinkedIn */}
          <div className="flex flex-col justify-between gap-6 bg-[#0D0D0D] p-7">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A3A3A0]">
                  01 / LINKEDIN
                </span>
                <LinkedinLogo size={22} className="text-[#FF3B00]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F4F4F2]">
                {profile.contact.linkedin.label}
              </h3>
              <p className="break-all font-mono text-xs text-[#A3A3A0]">
                {profile.contact.linkedin.handle}
              </p>
            </div>

            <a
              href={profile.contact.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-between border border-white/18 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F4F4F2] transition-colors hover:border-[#FF3B00] hover:text-[#FF3B00]"
            >
              <span>Buka Profil LinkedIn</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Instagram */}
          <div className="flex flex-col justify-between gap-6 bg-[#0D0D0D] p-7">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A3A3A0]">
                  02 / INSTAGRAM
                </span>
                <InstagramLogo size={22} className="text-[#FF3B00]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F4F4F2]">
                {profile.contact.instagram.handle}
              </h3>
              <p className="font-mono text-xs text-[#A3A3A0]">
                Visual updates, process logs &amp; creative experiments
              </p>
            </div>

            <a
              href={profile.contact.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-between border border-white/18 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F4F4F2] transition-colors hover:border-[#FF3B00] hover:text-[#FF3B00]"
            >
              <span>Buka Instagram</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Phone & WhatsApp */}
          <div className="flex flex-col justify-between gap-6 bg-[#0D0D0D] p-7">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A3A3A0]">
                  03 / PHONE &amp; WHATSAPP
                </span>
                <WhatsappLogo size={22} className="text-[#FF3B00]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold tabular-nums text-[#F4F4F2]">
                {profile.contact.phone.display}
              </h3>
              <p aria-live="polite" className="font-mono text-xs text-[#A3A3A0]">
                {copied ? "Nomor berhasil disalin ke clipboard." : "Fast response via WhatsApp"}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 border border-white/18 px-3 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F4F4F2] transition-colors hover:border-[#FF3B00]"
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-[#22C55E]" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    <span>Copy Number</span>
                  </>
                )}
              </button>

              <a
                href={profile.contact.phone.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 bg-[#FF3B00] px-3 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] transition-opacity hover:opacity-90"
              >
                <span>Chat via WhatsApp</span>
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* GitHub, Direct Channel & Quick Message Row */}
        <div className="contact-reveal mt-10 grid gap-8 border border-white/12 bg-[#111113] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF3B00]">
                DIRECT CHANNELS
              </p>
              <a
                href={profile.contact.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-white/12 bg-[#0D0D0D] p-4 font-mono text-sm text-[#F4F4F2] transition-colors hover:border-[#FF3B00]"
              >
                <span className="inline-flex items-center gap-3">
                  <GithubLogo size={18} className="text-[#FF3B00]" aria-hidden="true" />
                  github.com/{profile.contact.github.handle}
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={profile.contact.phone.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-white/12 bg-[#0D0D0D] p-4 font-mono text-sm text-[#F4F4F2] transition-colors hover:border-[#FF3B00]"
              >
                <span className="inline-flex items-center gap-3">
                  <WhatsappLogo size={18} className="text-[#FF3B00]" aria-hidden="true" />
                  {profile.contact.phone.display}
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              {profile.contact.email && (
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex items-center justify-between border border-white/12 bg-[#0D0D0D] p-4 font-mono text-sm text-[#F4F4F2] transition-colors hover:border-[#FF3B00]"
                >
                  <span className="inline-flex items-center gap-3">
                    <EnvelopeSimple size={18} className="text-[#FF3B00]" aria-hidden="true" />
                    {profile.contact.email}
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>

            <p className="font-mono text-xs leading-relaxed text-[#A3A3A0]">
              Berbasis di {profile.location} · Terbuka untuk diskusi proyek, freelance, dan
              kolaborasi teknis.
            </p>
          </div>

          <form onSubmit={handleQuickMessage} className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3A3A0]">
              SEND A MESSAGE
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#A3A3A0]"
                >
                  Nama
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => {
                    setSubmitted(false);
                    setSenderName(e.target.value);
                  }}
                  placeholder="Nama lengkap Anda"
                  className="w-full border border-white/15 bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F4F4F2] placeholder:text-[#A3A3A0]/50"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#A3A3A0]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => {
                    setSubmitted(false);
                    setSenderEmail(e.target.value);
                  }}
                  placeholder="email@perusahaan.com"
                  className="w-full border border-white/15 bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F4F4F2] placeholder:text-[#A3A3A0]/50"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#A3A3A0]"
              >
                Pesan Singkat
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={message}
                onChange={(e) => {
                  setSubmitted(false);
                  setMessage(e.target.value);
                }}
                placeholder="Ceritakan singkat proyek atau kebutuhan Anda..."
                className="w-full border border-white/15 bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F4F4F2] placeholder:text-[#A3A3A0]/50"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[#F4F4F2] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] transition-colors hover:bg-[#FF3B00]"
              >
                Kirim via WhatsApp
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </button>

              {submitted && (
                <p role="status" className="font-mono text-xs text-[#22C55E]">
                  Membuka WhatsApp dengan pesan Anda.
                </p>
              )}
            </div>
          </form>
        </div>

        <footer className="contact-reveal mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/12 pt-8 font-mono text-xs uppercase tracking-[0.14em] text-[#A3A3A0]">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.contact.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F2]"
            >
              LinkedIn
            </a>
            <a
              href={profile.contact.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F2]"
            >
              {profile.contact.instagram.handle}
            </a>
            <a
              href={profile.contact.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F2]"
            >
              GitHub
            </a>
            <a
              href={profile.contact.phone.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF3B00] transition-opacity hover:opacity-80"
            >
              WhatsApp
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
