export interface CompletedProject {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  description: string;
  features: string[];
  tech: string[];
  metrics: string;
  image: string;
  imageAlt: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface OnProgressProject {
  id: string;
  index: string;
  title: string;
  status: string;
  progress: number;
  summary: string;
  description: string;
  challenges: string;
  targetRelease: string;
  tech: string[];
  image: string;
  imageAlt: string;
}

export const completedProjects: CompletedProject[] = [
  {
    id: "namora-storage",
    index: "01",
    title: "Namora Storage",
    category: "Mobile Inventory · Android / Web",
    year: "2026",
    role: "Product & Mobile Developer",
    summary:
      "Aplikasi manajemen stok barang dan kain untuk operasional gudang harian dengan pencatatan masuk/keluar, ekspor Excel, dan laporan WhatsApp.",
    description:
      "Dibangun untuk menggantikan pencatatan stok manual yang rawan selisih. Namora Storage menyatukan dashboard kesehatan stok, histori mutasi barang masuk & keluar, arsip barang habis, pengingat harian otomatis, serta ekspor laporan ke format XLSX via SheetJS langsung dari perangkat.",
    features: [
      "Dashboard stok real-time dengan persentase stok aman & kalender aktivitas",
      "Pencatatan Barang Masuk / Keluar cepat dengan riwayat mutasi per item",
      "Ekspor data inventori ke Excel (XLSX) & ringkasan siap kirim ke WhatsApp",
      "Mode terang/gelap adaptif dan arsip barang dengan pemulihan instan",
    ],
    tech: ["HTML5", "Vanilla JS", "Capacitor 8", "SheetJS (XLSX)", "Android"],
    metrics: "Offline-Ready · Excel & WA Export",
    image: "/assets/projects/namora-storage.png",
    imageAlt: "Tampilan aplikasi mobile Namora Storage dengan ringkasan stok kantor",
  },
  {
    id: "matbangun",
    index: "02",
    title: "MatBangun Web System",
    category: "Construction Ops · Full-Stack SPA",
    year: "2026",
    role: "Frontend & Database Architect",
    summary:
      "Sistem pendataan material konstruksi dan pengajuan kebutuhan harian tukang/mandor dengan kontrol akses Admin & Mandor berbasis Supabase.",
    description:
      "Transformasi penuh dari aplikasi Android Room menjadi Web SPA responsif. Memisahkan hak akses mandor lapangan (input pembelian & ajukan kebutuhan mendesak) dan admin pemilik proyek (analitik finansial, grafik kategori pengeluaran, serta ekspor rekap WhatsApp).",
    features: [
      "Role-Based Access Control (Admin Pemilik vs Mandor Lapangan) via Supabase Auth",
      "Alur 'Beli & Catat' sekali klik dari daftar kebutuhan tukang ke pembukuan",
      "Grafik pengeluaran per kategori (Struktur, Dinding, Finishing, Instalasi, Atap)",
      "Ekspor rekapitulasi anggaran dan kebutuhan material langsung ke format WhatsApp",
    ],
    tech: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    metrics: "Multi-Role RBAC · Real-time Sync",
    image: "/assets/projects/matbangun.png",
    imageAlt: "Antarmuka web MatBangun Web System untuk manajemen material konstruksi",
  },
  {
    id: "docuscan",
    index: "03",
    title: "DocuScan",
    category: "Document Scanner · Flutter Android",
    year: "2026",
    role: "Mobile & Image Processing Engineer",
    summary:
      "Pemindai dokumen 100% offline & local-first berbasis Flutter dengan quad-crop 4 titik, 9 filter citra murni Dart, OCR, dan komposer PDF.",
    description:
      "Alternatif pemindai dokumen tanpa iklan dan tanpa unggah ke server eksternal. Semua proses—dari deteksi tepi dokumen, kaca pembesar sudut (magnifier loupe), filter Black & White / Auto Enhance, pengenalan teks Google ML Kit, hingga penggabungan PDF—berjalan lokal di perangkat.",
    features: [
      "Batch scanning multi-halaman plus preset KTP 2-sisi otomatis dalam 1 kanvas",
      "Koreksi perspektif 4-titik interaktif dengan magnifier loupe presisi",
      "9 filter pemrosesan citra murni Dart + pengenalan teks OCR offline",
      "Ekspor, gabung, pisah, kompresi, watermark, dan tanda tangan PDF lokal",
    ],
    tech: ["Flutter", "Dart", "Google ML Kit OCR", "SQLite", "PDF Engine"],
    metrics: "100% Offline · Zero Telemetry",
    image: "/assets/projects/docuscan.png",
    imageAlt: "Pratinjau antarmuka DocuScan untuk pemindaian dan ekspor PDF offline",
  },
  {
    id: "os-scheduler-lab",
    index: "04",
    title: "OS Scheduler Lab",
    category: "Systems Simulation · Native Android",
    year: "2026",
    role: "Kotlin & Compose Developer",
    summary:
      "Aplikasi simulasi dan visualisasi 6 algoritma CPU scheduling sistem operasi berbasis Kotlin, Jetpack Compose, dan Room Database.",
    description:
      "Dirancang untuk menguji dan memvisualisasikan fenomena penjadwalan CPU secara deterministik di perangkat Android tanpa webview. Mendukung skenario uji langsung seperti Convoy Effect, Starvation & Priority Inversion, serta sensitivitas quantum Round Robin.",
    features: [
      "6 algoritma native: FCFS, SJF, SRTF, Round Robin, Priority NP & Preemptive",
      "Perhitungan otomatis Average Waiting Time (AWT), ATAT, dan CPU Utilization",
      "Preset studi kasus Sistem Operasi (Convoy Effect, Starvation, CPU Idle Check)",
      "Penyimpanan skenario lokal berbasis Room Database & Jetpack Compose UI",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Kotlin DSL", "Room DB", "Android"],
    metrics: "6 CPU Algorithms · Native 100%",
    image: "/assets/projects/os-scheduler-lab.png",
    imageAlt: "Preview arsitektur dan Gantt Chart OS Scheduler Lab untuk simulasi CPU",
  },
  {
    id: "kuliahku",
    index: "05",
    title: "Kuliahku Android",
    category: "Academic Productivity · Android",
    year: "2026",
    role: "Mobile Developer",
    summary:
      "Aplikasi jadwal kuliah Android dengan penjadwalan ulang notifikasi lokal otomatis untuk 4 minggu ke depan dan ekspor jadwal ke PDF.",
    description:
      "Dibangun dengan HTML/JS ringan yang dibungkus Capacitor dan plugin Local Notifications agar pengingat kelas tetap andal di sistem Android 12+ (exact alarms) tanpa ketergantungan backend.",
    features: [
      "Penjadwalan otomatis notifikasi lokal 4 minggu ke depan setiap buka aplikasi",
      "Manajemen jadwal mata kuliah, ruang, dan jam secara offline",
      "Ekspor jadwal kuliah mingguan ke PDF langsung melalui jsPDF",
    ],
    tech: ["JavaScript", "Capacitor 8", "Local Notifications", "jsPDF", "Android"],
    metrics: "4-Week Auto Alarm · PDF Export",
    image: "/assets/projects/kuliahku.png",
    imageAlt: "Tampilan aplikasi jadwal kuliah Kuliahku Android",
  },
];

export const onProgressProjects: OnProgressProject[] = [
  {
    id: "porting-olu",
    index: "01",
    title: "Aplikasi Porting OLU (OLU Notify)",
    status: "In Development",
    progress: 78,
    summary:
      "Klien mobile Android zero-backend untuk LMS Moodle kampus (OLU) dengan sinkronisasi tugas real-time, countdown deadline, dan notifikasi lokal bertingkat.",
    description:
      "Menjembatani portal OLU berbasis web ke aplikasi Android responsif menggunakan Dual-Mode Adapter (CapacitorHttp & CapacitorCookies): memprioritaskan Moodle Mobile Web Services API dan otomatis fallback ke session scraper bila Web Services dinonaktifkan admin kampus.",
    challenges:
      "Menangani perbedaan struktur HTML Moodle per fakultas pada mode fallback scraper, mencegah CORS di Android WebView melalui native HTTP layer, serta menjadwalkan pengingat bertingkat (H-5 Hari s/d H-1 Jam) secara presisi.",
    targetRelease: "Q1 2027 · Beta Internal Kampus",
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Capacitor 8", "jsPDF"],
    image: "/assets/projects/porting-olu.png",
    imageAlt: "Tampilan dan arsitektur aplikasi mobile OLU Notify untuk LMS Moodle",
  },
  {
    id: "bot-trading-ea",
    index: "02",
    title: "Bot Trading EA (Expert Advisor MT5)",
    status: "In Development / Backtesting",
    progress: 64,
    summary:
      "Expert Advisor MQL5 kuantitatif berbasis model difusi Ornstein-Uhlenbeck & filter tren D1 dengan mesin kepatuhan risiko prop-firm ketat.",
    description:
      "Arsitektur modular MQL5 (RegimeFilter, OUEstimator, EntrySignal, RiskManager, AssetClassLimiter, BestDayTracker) yang telah melewati audit backtest 5,8 tahun (136.415 bar M15 / 8,15 juta tick aktual) dengan 0 pelanggaran Daily Loss 4% dan Static Drawdown 6%.",
    challenges:
      "Kalibrasi ulang filter makro D1 SMA 50/200 yang terlalu restriktif (menolak >17.000 sinyal sehingga frekuensi trade rendah dan expectancy masih negatif di data 5,8 tahun) agar mencapai Profit Factor ≥1.50 tanpa mengorbankan proteksi drawdown prop-firm.",
    targetRelease: "Q2 2027 · Out-of-Sample Walk-Forward v2",
    tech: ["MQL5", "MetaTrader 5", "Python Analytics", "Ornstein-Uhlenbeck", "Risk Engine"],
    image: "/assets/projects/bot-trading-ea.png",
    imageAlt: "Grafik eksekusi dan audit backtest MQL5 Expert Advisor pada XAUUSD M1",
  },
];
