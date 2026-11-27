export interface Certification {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  credentialUrl: string;
  skills: string[];
  image?: string; // taruh file di /public/images/certs/, contoh: "/images/certs/mos-excel.png"
}

export const certifications: Certification[] = [
  {
    slug: "mos-excel-associate",
    title: "Microsoft Office Specialist: Excel Associate Microsoft 365 Apps",
    issuer: "Certiport",
    date: "2025",
    description:
      "Membuktikan kompetensi profesional dalam pemodelan data, formulasi kalkulasi logika tingkat lanjut, serta analisis visual menggunakan Microsoft Excel.",
    credentialUrl:
      "https://www.credly.com/badges/a0438cdc-7b6c-4c65-9f85-ef58d92c47d2/",
    skills: ["Microsoft Excel", "Data Analysis", "Spreadsheet"],
    image: "/images/certs/mos-certificate.png",
  },
  {
    slug: "prompt-engineering-dicoding",
    title: "Prompt Engineering for Software Developers",
    issuer: "Dicoding",
    date: "2026",
    description:
      "Memvalidasi keahlian perancangan prompt terstruktur, manajemen konteks dinamis, dan teknik optimasi output AI untuk efisiensi pengembangan perangkat lunak.",
    credentialUrl: "https://www.dicoding.com/certificates/0LZ0YK0O0X65",
    skills: ["Prompt Engineering", "AI", "NLP"],
    image: "/images/certs/prompt-dicoding.png",
  },
  {
    slug: "sql-dasar-dicoding",
    title: "Belajar Dasar Structured Query Language (SQL)",
    issuer: "Dicoding",
    date: "2024",
    description:
      "Menguasai perancangan kueri basis data relasional, manipulasi data (CRUD), penggabungan tabel berelasi (JOIN), dan integritas data menggunakan SQL.",
    credentialUrl: "https://www.dicoding.com/certificates/0LZ06M5YQZ65",
    skills: ["SQL", "Database", "Querying"],
    image: "/images/certs/sql-dicoding.png",
  },
  {
    slug: "ml-untuk-pemula-dicoding",
    title: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding",
    date: "2026",
    description:
      "Mempersiapkan diri untuk menjadi seorang Machine Learning Engineer dengan mempelajari mulai dari dasar-dasar algoritma Machine Learning, cara kerja model, hingga proses evaluasi model.",
    credentialUrl: "https://www.dicoding.com/certificates/0LZ06M5YQZ65",
    skills: ["Machine Learning", "AI", "Data Science", "Data", "Machine Learning Model"],
    image: "/images/certs/ml-dicoding.png",
  },
  {
    slug: "dasar-ai-dicoding",
    title: "Belajar Dasar AI",
    issuer: "Dicoding",
    date: "2024",
    description:
      "Memahami fundamental konseptual kecerdasan buatan, alur kerja machine learning & deep learning, serta penerapan algoritma cerdas dalam skenario riil.",
    credentialUrl: "https://www.dicoding.com/certificates/ERZR12Q2QZYV",
    skills: ["AI", "Machine Learning", "Deep Learning"],
    image: "/images/certs/ai-dicoding.png",
  },
  {
    slug: "ai-class-asean",
    title: "AI Class: Artificial Intelligence for ASEAN",
    issuer: "AI Class ASEAN",
    date: "2026",
    description:
      "Mempelajari dasar-dasar kecerdasan buatan, termasuk konsep, algoritma, dan membangun future-ready skills",
    credentialUrl: "",
    skills: ["AI", "Fundamental AI", "AI Ethics"],
    image: "/images/certs/aiclassasean.png",
  },
  {
    slug: "memulai-pemrograman-dengan-python",
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding",
    date: "2026",
    description:
      "Mempelajari dasar-dasar bahasa pemrograman Python, termasuk sintaks, struktur kontrol, fungsi, dan modul.",
    credentialUrl: "https://www.dicoding.com/certificates/JMZVO6KLQXN9",
    skills: ["Python", "Programming"],
    image: "/images/certs/python-dicoding.png",
  },
  {
    slug: "belajar-dasar-data-science",
    title: "Belajar Dasar Data Science",
    issuer: "Dicoding",
    date: "2024",
    description:
      "Mempelajari dasar-dasar data science, termasuk fundamental data science seperti, pembersihan data, visualisasi data, dan analisis data, hingga teknologi dan tools pendukung.",
    credentialUrl: "https://www.dicoding.com/certificates/JMZV4RD2NXN9",
    skills: ["Data Science", "Python", "Data Analysis", "Tools"],
    image: "/images/certs/ds-dicoding.png",
  },
];

export function getCertificationBySlug(slug: string) {
  return certifications.find((c) => c.slug === slug);
}
