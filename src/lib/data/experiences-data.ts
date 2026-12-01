import { Experiences } from "@/features/portfolio/experience/types";

export const experiencesData: Experiences[] = [
  {
    company: "RS. Panti Rapih",
    role: "Front-End Website Developer",
    start_date: "2024-03",
    responsibilities: [
      "Membangun fitur pengajuan pengadaan pada modul Logistik dengan alur persetujuan bertingkat (kepala unit, pengadaan, akuntansi, direksi, hingga yayasan) yang digunakan oleh seluruh unit rumah sakit.",
      "Merancang dan membangun dashboard IGD serta website antrian poli dari desain awal, menggunakan React JS, Tailwind CSS, dan TanStack Query.",
      "Membangun dua aplikasi informasi kamar rawat inap (panel admin dan website publik) yang menggantikan katalog kertas, lengkap dengan komponen UI reusable dan autentikasi JWT, serta mengatasi bug kritis melalui lazy loading gambar dan penonaktifan autoplay video.",
      "Berkontribusi dalam pembangunan website layanan rawat inap: menentukan struktur file, mengoptimalkan pemanggilan API dengan fitur enabled pada TanStack Query, dan mendigitalkan formulir kertas.",
      "Mendesain ulang navigasi sidebar, berkolaborasi dengan tim back-end dalam pembuatan dan integrasi REST API.",
    ],
  },
  {
    company: "GKJ Pakem",
    role: "Front-End Web Developer (Freelance)",
    start_date: "2026-08",
    end_date: "2026-09",
    responsibilities: [
      "Mengimplementasikan desain responsif (mobile dan tablet) pada aplikasi yang sudah ada berdasarkan desain desktop.",
      "Membangun fitur dan halaman baru untuk menampilkan data master warga yang dapat diakses publik tanpa login.",
    ],
  },
  {
    company: "ZenBytes",
    role: "Front-End Web Developer (Freelance)",
    start_date: "2026-01",
    end_date: "2026-03",
    responsibilities: [
      "Membangun sistem informasi manajemen perpustakaan menggunakan Next.js, shadcn/ui, dan Tailwind CSS.",
      "Mengembangkan fitur CRUD untuk modul Master Member, Master Penerbit, Master Buku, dan Master Salinan Buku.",
      "Mengimplementasikan desain seluruh fitur menjadi UI yang responsif dan reusable.",
      "Mengelola server state dan pengambilan data menggunakan TanStack Query.",
    ],
  },
  {
    company: "ZenBytes",
    role: "Front-End Web Developer (Freelance)",
    start_date: "2024-12",
    end_date: "2025-03",
    responsibilities: [
      "Mengembangkan modul Bimbingan Konseling pada SIMES (Sistem Informasi Manajemen Sekolah) untuk pengelolaan jadwal dan layanan siswa.",
      "Berkontribusi dalam refactor modul Bimbingan Konseling untuk meningkatkan usability dan menyesuaikan kebutuhan operasional sekolah.",
      "Mengembangkan fitur Program Kerja Bulanan (Probul) lengkap dengan ekspor Excel, PDF, dan cetak laporan.",
      "Menerjemahkan desain menjadi UI yang responsif menggunakan React JS, TypeScript, Tailwind CSS, dan Ant Design.",
      "Mengintegrasikan REST API menggunakan Axios dan TanStack Query serta menerapkan autentikasi berbasis JWT.",
    ],
  },
  {
    company: "GKJ Pakem",
    role: "Front-End Web Developer (Freelance)",
    start_date: "2024-11",
    end_date: "2025-01",
    responsibilities: [
      "Membangun sistem manajemen data jemaat dan kegiatan gereja yang menggantikan pencatatan manual di kertas menjadi digital.",
      "Mengimplementasikan desain menjadi antarmuka yang responsif dan mudah digunakan dengan React JS dan Tailwind CSS.",
      "Mengintegrasikan REST API menggunakan Axios dan TanStack Query, serta menerapkan autentikasi berbasis JWT bersama tim back-end.",
    ],
  },
  {
    company: "KOMINFO Klaten",
    role: "Fullstack Web Developer (Magang)",
    start_date: "2022-03",
    end_date: "2022-07",
    responsibilities: [
      "Mengembangkan website PPID untuk pengelolaan dan publikasi informasi publik Kabupaten Klaten, dikerjakan secara mandiri dari awal hingga akhir.",
      "Merancang UI/UX menggunakan Figma dan mengimplementasikannya dengan Vue JS.",
      "Merancang database serta membangun layanan back-end, API, dan panel admin menggunakan Laravel.",
      "Membangun fitur manajemen konten untuk publikasi dokumen resmi.",
    ],
  },
];
