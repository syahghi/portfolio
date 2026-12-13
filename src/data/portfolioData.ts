export interface UIDesignProject {
  id: string;
  category: 'Web App' | 'Mobile App' | 'E-commerce' | 'Website' | 'AI';
  title: string;
  tagline: string;
  description: string;
  image: string;
  dribbbleUrl: string;
  logoLetter: string;
  logoBgColor: string;
  ambientGradient: string;
  cardTint: string;
}

export interface ITSupportProject {
  id: string;
  category: 'Hardware' | 'Operating System' | 'Network' | 'Helpdesk';
  title: string;
  scope: string;
  description: string;
  procedures: string[];
  tools: string[];
  metrics: string;
}

export const personalInfo = {
  name: "Syahrul Ghifari",
  username: "syahghi",
  roles: ["UI/UX Designer", "IT Support Specialist"],
  headline: "Membangun antarmuka mobile dan web yang bersih, intuitif, dan nyaman digunakan, dengan fondasi disiplin teknis pemeliharaan sistem komputer, hardware workstation, dan kestabilan jaringan operasional.",
  location: "Medan, Indonesia",
  email: "syahrulghifari.work@gmail.com",
  dribbble: "https://dribbble.com/syahghi",
};

export const uiProjects: UIDesignProject[] = [
  {
    id: "apps-event",
    category: "Mobile App",
    title: "Event & Ticket Booking App",
    tagline: "Mobile App • Booking UI",
    description: "Perancangan aplikasi mobile pemesanan tiket event konser dan seminar dengan eksplorasi jadwal, denah tempat duduk interaktif, dan e-ticket langsung.",
    image: "/portfolio/APPS-EVENT.webp",
    dribbbleUrl: "https://dribbble.com/syahghi",
    logoLetter: "EV",
    logoBgColor: "bg-emerald-600",
    ambientGradient: "linear-gradient(135deg, rgba(209, 250, 229, 0.88) 0%, rgba(167, 243, 208, 0.75) 50%, rgba(236, 253, 245, 0.92) 100%)",
    cardTint: "rgba(209, 250, 229, 0.62)"
  },
  {
    id: "hris",
    category: "Web App",
    title: "HRIS Enterprise Management Dashboard",
    tagline: "Web App • Dashboard",
    description: "Dashboard sistem manajemen sumber daya manusia enterprise untuk monitoring absensi karyawan, pengajuan cuti otomatis, dan struktur organisasi.",
    image: "/portfolio/HRIS.webp",
    dribbbleUrl: "https://dribbble.com/syahghi",
    logoLetter: "HR",
    logoBgColor: "bg-blue-600",
    ambientGradient: "linear-gradient(135deg, rgba(219, 234, 254, 0.92) 0%, rgba(191, 219, 254, 0.82) 50%, rgba(239, 246, 255, 0.94) 100%)",
    cardTint: "rgba(219, 234, 254, 0.62)"
  },
  {
    id: "landing-page",
    category: "E-commerce",
    title: "Digital Product & Commerce Landing Page",
    tagline: "E-commerce • Conversion UX",
    description: "Desain landing page produk digital dan katalog penjualan dengan hierarki visual terarah, visualisasi benefit fitur yang jujur, dan micro-copy konversi pembelian.",
    image: "/portfolio/LANDING-PAGE.webp",
    dribbbleUrl: "https://dribbble.com/syahghi",
    logoLetter: "LP",
    logoBgColor: "bg-indigo-600",
    ambientGradient: "linear-gradient(135deg, rgba(254, 240, 138, 0.90) 0%, rgba(253, 224, 71, 0.68) 50%, rgba(254, 249, 195, 0.92) 100%)",
    cardTint: "rgba(254, 240, 138, 0.58)"
  },
  {
    id: "landingpage-agency",
    category: "Website",
    title: "Creative Agency & Studio Showcase",
    tagline: "Website • Branding",
    description: "Website portofolio agensi kreatif modern dengan tipografi berkarakter, etalase karya terkurasi, dan formulir kerja sama klien yang elegan.",
    image: "/portfolio/LANDINGPAGE-AGENCY.webp",
    dribbbleUrl: "https://dribbble.com/syahghi",
    logoLetter: "AG",
    logoBgColor: "bg-zinc-900",
    ambientGradient: "linear-gradient(135deg, rgba(224, 242, 254, 0.92) 0%, rgba(186, 230, 253, 0.80) 50%, rgba(240, 249, 255, 0.94) 100%)",
    cardTint: "rgba(224, 242, 254, 0.62)"
  },
  {
    id: "login-web-ingco",
    category: "Web App",
    title: "INGCO Web Portal & Login Authentication",
    tagline: "Web App • Auth Flow",
    description: "Desain portal masuk web resmi INGCO dengan verifikasi multi-faktor, proteksi credential, dan navigasi transisi login yang mulus.",
    image: "/portfolio/LOGIN-PAGE-WEB-INGCO.webp",
    dribbbleUrl: "https://dribbble.com/syahghi",
    logoLetter: "IN",
    logoBgColor: "bg-amber-500",
    ambientGradient: "linear-gradient(135deg, rgba(254, 243, 199, 0.94) 0%, rgba(252, 211, 77, 0.70) 50%, rgba(255, 251, 235, 0.94) 100%)",
    cardTint: "rgba(254, 243, 199, 0.62)"
  },
  {
    id: "login-page-mobile",
    category: "AI",
    title: "AI Security & Smart Onboarding Auth",
    tagline: "AI • Biometric Security",
    description: "Alur registrasi cerdas dan validasi biometrik aplikasi mobile dengan deteksi wajah AI, validasi input interaktif, serta onboarding yang cepat.",
    image: "/portfolio/LOGIN-PAGE.webp",
    dribbbleUrl: "https://dribbble.com/syahghi",
    logoLetter: "AI",
    logoBgColor: "bg-purple-600",
    ambientGradient: "linear-gradient(135deg, rgba(203, 213, 225, 0.88) 0%, rgba(147, 197, 253, 0.58) 50%, rgba(241, 245, 249, 0.92) 100%)",
    cardTint: "rgba(203, 213, 225, 0.58)"
  }
];

export const itProjects: ITSupportProject[] = [
  {
    id: "it-hardware",
    category: "Hardware",
    title: "Perakitan, Diagnostik & Pemeliharaan Workstation",
    scope: "Hardware Assembly & Thermal Optimization",
    description: "Perawatan berkala hardware PC dan laptop kantor: pembersihan debu, repasting pasta termal, pengujian stabilitas PSU dan RAM, serta upgrade storage NVMe.",
    procedures: ["Pengujian MemTest86", "Health Check CrystalDiskInfo", "Manajemen Kabel Workstation", "Penggantian Komponen Rusak"],
    tools: ["Thermal Paste Artic/Noctua", "Precision Screwdriver Set", "Multimeter / PSU Tester", "Hardware Diagnostic Suites"],
    metrics: "Mencegah thermal throttling dan menjaga usia pakai perangkat kerja."
  },
  {
    id: "it-os",
    category: "Operating System",
    title: "Standardisasi OS & Golden Image Deployment",
    scope: "Windows 10/11 & Linux Provisioning",
    description: "Pembuatan citra sistem operasi baku (golden image) dengan driver teruji dan software esensial kantor, siap deploy massal dalam hitungan menit.",
    procedures: ["Sysprep Golden Image Setup", "Batch & PowerShell Automation", "Konfigurasi Group Policy (GPO)", "Penetapan Lisensi & Anti-Virus"],
    tools: ["Clonezilla", "Rufus", "PowerShell", "Microsoft Sysprep"],
    metrics: "Memangkas waktu instalasi komputer baru dari 2 jam menjadi 25 menit per unit."
  },
  {
    id: "it-network",
    category: "Network",
    title: "Infrastruktur Jaringan LAN/WLAN & Router Mikrotik",
    scope: "Office Network & Connectivity",
    description: "Instalasi dan pengkabelan crimping kabel RJ45 Cat6, setting switch jaringan, konfigurasi router Mikrotik (bandwidth management, firewall dasar), dan access point.",
    procedures: ["Crimping RJ45 & Cable Testing", "Konfigurasi Mikrotik Winbox", "Bandwidth Queues & DHCP Server", "Access Point Mesh Optimization"],
    tools: ["Mikrotik RouterOS", "Cable Tester RJ45", "Crimping Pliers", "Wireshark"],
    metrics: "Menjamin koneksi internet stabil tanpa bottleneck antar divisi."
  },
  {
    id: "it-helpdesk",
    category: "Helpdesk",
    title: "Sistem Helpdesk & Dukungan Pengguna Jarak Jauh",
    scope: "Technical Support & Troubleshooting",
    description: "Penanganan kendala teknis harian pengguna secara cepat: troubleshooting printer jaringan, email kantor, pemulihan data lokal, dan dukungan remote.",
    procedures: ["Remote Diagnostics AnyDesk/TeamViewer", "Troubleshooting Network Shared Printer", "Data Backup & Recovery", "SOP Dokumentasi Kendala Pengguna"],
    tools: ["AnyDesk", "TeamViewer", "Ticketing System", "Backup Drive Solution"],
    metrics: "Respon problem solving cepat dengan tingkat penyelesaian kendala di bawah 30 menit."
  }
];

export const skillCategories = [
  {
    title: "UI/UX Design Skills",
    skills: ["Mobile App UI", "Web Dashboard UI", "Design Systems & Tokens", "Wireframing & Prototyping", "User Research & Flow", "Auto-Layout & Components", "Figma & FigJam"]
  },
  {
    title: "IT Support Skills",
    skills: ["Hardware Assembly & Repaste", "Windows 10/11 & Linux Deployment", "Mikrotik & LAN Cabling RJ45", "Hardware Diagnostics (RAM/Disk)", "Software Patching & Imaging", "Remote Helpdesk Support", "Printer & Device Networking"]
  }
];

export const skillMatrix = skillCategories;
