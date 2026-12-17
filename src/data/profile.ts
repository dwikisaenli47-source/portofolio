export interface CapabilityColumn {
  index: string;
  title: string;
  detail: string;
}

export interface StatItem {
  value: string;
  targetNumber: number;
  padZero?: boolean;
  suffix?: string;
  label: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  role: string;
  manifesto: string;
  statementEyebrow: string;
  statementHeadlineLines: [string, string];
  statementBody: string;
  currentStatus: string;
  location: string;
  available: boolean;
  availabilityLabel: string;
  capabilities: CapabilityColumn[];
  stats: StatItem[];
  assets: {
    heroBg: string;
    avatar: string;
    portrait: string;
  };
  contact: {
    linkedin: {
      label: string;
      handle: string;
      url: string;
    };
    instagram: {
      label: string;
      handle: string;
      url: string;
    };
    phone: {
      display: string;
      copyValue: string;
      whatsappUrl: string;
    };
    github: {
      handle: string;
      url: string;
    };
    email?: string;
  };
}

export const profile: Profile = {
  name: "AZDWIKI SAENLI",
  firstName: "AZDWIKI",
  lastName: "SAENLI",
  initials: "AS.",
  role: "Systems & Information Technology · Creative Builder",
  manifesto:
    "Membangun sistem yang terukur di balik antarmuka yang tenang—dari aplikasi Android offline-first, WebGL interaktif, hingga otomasi kuantitatif.",
  statementEyebrow: "02 / MANIFESTO & CURRENT STATUS",
  statementHeadlineLines: ["ENGINEERED FOR CLARITY.", "BUILT TO SHIP."],
  statementBody:
    "Mahasiswa Sistem & Teknologi Informasi (UHAMKA) yang fokus menerjemahkan kebutuhan lapangan yang berantakan menjadi perangkat lunak cepat, deterministik, dan bebas bloat.",
  currentStatus: "Mahasiswa Sistem & Teknologi Informasi · Builder · Open for Collaboration",
  location: "Jakarta, WIB",
  available: true,
  availabilityLabel: "OPEN FOR COLLABORATION",
  capabilities: [
    {
      index: "01",
      title: "SYSTEMS & MOBILE",
      detail: "React, TypeScript, Flutter & Capacitor offline-first architecture.",
    },
    {
      index: "02",
      title: "INTERACTIVE WEBGL",
      detail: "Three.js, React Three Fiber, GLSL shaders, GSAP & Lenis.",
    },
    {
      index: "03",
      title: "QUANT & AUTOMATION",
      detail: "MQL5 Expert Advisor, Python backtesting & deterministic risk engines.",
    },
  ],
  stats: [
    { value: "05", targetNumber: 5, padZero: true, label: "Completed Builds" },
    { value: "02", targetNumber: 2, padZero: true, label: "Active In Progress" },
    { value: "60 FPS", targetNumber: 60, suffix: " FPS", label: "Motion Budget" },
  ],
  assets: {
    heroBg: "/assets/background-1.jpeg",
    avatar: "/assets/avatar.jpeg",
    portrait: "/assets/portrait.jpg",
  },
  contact: {
    linkedin: {
      label: "Azdwiki Saenli",
      handle: "linkedin.com/in/azdwiki-saenli-2a25813a4",
      url: "https://www.linkedin.com/in/azdwiki-saenli-2a25813a4",
    },
    instagram: {
      label: "Instagram",
      handle: "@saenli_kiii",
      url: "https://www.instagram.com/saenli_kiii",
    },
    phone: {
      display: "+62 838-4968-6857",
      copyValue: "+62 838-4968-6857",
      whatsappUrl: "https://wa.me/6283849686857",
    },
    github: {
      handle: "dwikisaenli47-source",
      url: "https://github.com/dwikisaenli47-source",
    },
    email: "dwikisaenli47@gmail.com",
  },
};
