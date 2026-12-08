"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
  t: (value) => value,
});

const idMessages = {
  "Menu": "Menu",
  "Home": "Beranda",
  "About": "Tentang",
  "Projects": "Proyek",
  "Contact": "Kontak",
  "Activate light theme": "Aktifkan tema terang",
  "Activate dark theme": "Aktifkan tema gelap",
  "Light theme": "Tema terang",
  "Dark theme": "Tema gelap",
  "Switch language to Indonesian": "Ganti bahasa ke Indonesia",
  "Switch language to English": "Ganti bahasa ke Inggris",
  "Scroll": "Gulir",
  "Download CV": "Unduh CV",
  "Contact Me": "Hubungi Saya",
  "About Me": "Tentang Saya",
  "A brief introduction to my professional journey.": "Sekilas tentang perjalanan profesional saya",
  "Learn More": "Selengkapnya",
  "My Projects": "Proyek Saya",
  "Selected works and projects I have built over the years.": "Kumpulan karya dan proyek yang telah saya kerjakan selama ini",
  "More projects are currently in progress.": "Beberapa proyek lainnya masih dalam proses pengerjaan",
  "Get In Touch": "Hubungi Saya",
  "Feel free to contact me if you have any": "Silakan hubungi saya jika Anda memiliki",
  "questions or just want to say hi.": "pertanyaan atau sekadar ingin menyapa",
  "Who Am I?": "Siapa Saya?",
  "My professional journey has given me the opportunity to explore a range of fields, from business operations and customer service to production processes and creative design. Through these experiences, I have developed an understanding of work coordination, administrative management, product distribution, customer support, and day-to-day operations.": "Perjalanan profesional saya memberi kesempatan untuk mengenal berbagai bidang, mulai dari operasional bisnis dan pelayanan pelanggan hingga proses produksi dan desain kreatif. Dari pengalaman tersebut, saya memahami koordinasi kerja, pengelolaan administrasi, distribusi produk, penanganan pelanggan, serta operasional sehari-hari.",
  "In previous roles, I have been involved in managing documentation and schedules, coordinating teams, supporting sales and marketing activities, serving customers, and maintaining product quality. These responsibilities have strengthened my ability to work flexibly, pay attention to detail, and adapt to different workplace needs and environments.": "Dalam pekerjaan sebelumnya, saya terlibat dalam pengelolaan dokumentasi dan jadwal, koordinasi tim, kegiatan penjualan dan pemasaran, pelayanan pelanggan, serta menjaga kualitas produk. Berbagai tanggung jawab tersebut membentuk kemampuan saya untuk bekerja secara fleksibel, teliti, dan beradaptasi dengan kebutuhan serta lingkungan kerja yang berbeda.",
  "I am currently pursuing a degree in": "Saat ini saya sedang menempuh pendidikan di bidang",
  "Retail Management at Bojonegoro University": "Manajemen Ritel di Universitas Bojonegoro",
  ". I am interested in the retail business, marketing, inventory management, and business operations. I also work as a": ". Saya memiliki ketertarikan pada bisnis ritel, pemasaran, pengelolaan persediaan, dan operasional bisnis. Saya juga bekerja sebagai",
  "freelance graphic designer": "desainer grafis lepas",
  ", focusing on visual communication and developing creative ideas through digital design.": ", dengan fokus pada komunikasi visual dan pengembangan ide kreatif melalui desain digital.",
  "I continue to develop my skills in": "Saya terus mengembangkan kemampuan di bidang",
  "graphic design, digital marketing, sales operations, and business management": "desain grafis, pemasaran digital, operasional penjualan, dan manajemen bisnis",
  ". By combining my work experience, academic knowledge, and creative skills, I aim to broaden my professional perspective and make meaningful contributions to future projects and business opportunities.": ". Dengan menggabungkan pengalaman kerja, pengetahuan akademis, dan keterampilan kreatif, saya ingin memperluas wawasan profesional serta memberikan kontribusi yang bermanfaat bagi proyek dan peluang bisnis di masa mendatang.",
  "Creative & Media": "Kreativitas & Media",
  "Photography": "Fotografi",
  "I have a strong interest in photography, with skills ranging from composition, lighting, and perspective to capturing moments through a creative visual approach. I also edit photographs to create compelling, distinctive imagery.": "Saya memiliki minat dan kemampuan dalam fotografi, mulai dari memahami komposisi, pencahayaan, dan perspektif hingga mengabadikan momen melalui sudut pandang visual yang kreatif. Saya juga mengolah foto untuk menghasilkan visual yang menarik dan memiliki karakter.",
  "Videography": "Videografi",
  "I have experience in videography, including camera work, visual composition, lighting, and video editing, with a focus on storytelling through dynamic, detailed, and cinematic visuals.": "Saya memiliki pengalaman dalam videografi, mencakup pengambilan gambar, komposisi visual, pencahayaan, dan penyuntingan video, dengan fokus pada penyampaian cerita melalui visual yang dinamis, detail, dan sinematik.",
  "Editing Experience": "Pengalaman Editing",
  "Editor": "Editor",
  "Code Editor": "Editor Kode",
  "Graphic Design": "Desain Grafis",
  "Tools": "Peralatan",
  "Motion Graphics": "Grafis Bergerak",
  "Video Editing": "Penyuntingan Video",
  "Professional Experience": "Pengalaman Profesional",
  "Let's go back in time.": "Mari melihat kembali perjalanan karier saya",
  "Timeline date": "Periode",
  "A journey through my experience": "Perjalanan pengalaman profesional saya",
  "Present": "Sekarang",
  "Freelance": "Lepas",
  "Part-time": "Paruh waktu",
  "Full-time": "Penuh waktu",
  "East Java, Indonesia · Hybrid": "Jawa Timur, Indonesia · Hibrida",
  "Bojonegoro, East Java, Indonesia · Remote": "Bojonegoro, Jawa Timur, Indonesia · Jarak jauh",
  "Bojonegoro, East Java, Indonesia · On-site": "Bojonegoro, Jawa Timur, Indonesia · Di lokasi",
  "Gayungan, Surabaya, East Java, Indonesia · On-site": "Gayungan, Surabaya, Jawa Timur, Indonesia · Di lokasi",
  "Kedamean, Gresik, East Java, Indonesia · On-site": "Kedamean, Gresik, Jawa Timur, Indonesia · Di lokasi",
  "Personal Assistant": "Asisten Pribadi",
  "Distributor / Sales – Non-Subsidized Fertilizer": "Distributor / Penjualan – Pupuk Non-Subsidi",
  "Waiter": "Pramusaji",
  "Cook Helper / Service Crew": "Asisten Dapur / Kru Layanan",
  "Factory Worker": "Pekerja Pabrik",
  "Support administrative and operational activities for the Free Nutritious Meals (MBG) program, including schedule coordination, documentation, operational reporting, and team communication.": "Mendukung kegiatan administrasi dan operasional Program Makan Bergizi Gratis (MBG), termasuk koordinasi jadwal, dokumentasi, laporan operasional, dan komunikasi tim.",
  "Handle sales and distribution activities for non-subsidized fertilizer products, supported by product knowledge, customer communication, sales negotiation, and coordination of distribution needs.": "Menangani kegiatan penjualan dan distribusi produk pupuk non-subsidi dengan dukungan pengetahuan produk, komunikasi pelanggan, negosiasi penjualan, dan koordinasi kebutuhan distribusi.",
  "Supported daily food and beverage operations at the outlet, including food preparation, customer service, and maintaining smooth service activities.": "Mendukung operasional makanan dan minuman sehari-hari di gerai, termasuk persiapan makanan, pelayanan pelanggan, dan kelancaran kegiatan layanan.",
  "Assisted kitchen and customer service operations, including food preparation, food service sanitation, and teamwork during daily activities.": "Membantu operasional dapur dan pelayanan pelanggan, termasuk persiapan makanan, sanitasi layanan makanan, dan kerja sama tim dalam kegiatan sehari-hari.",
  "Supported skincare manufacturing and product packaging activities while maintaining workplace discipline, accuracy, and coordination with team members.": "Mendukung proses produksi skincare dan pengemasan produk dengan menjaga disiplin kerja, ketelitian, serta koordinasi bersama anggota tim.",
  "Administrative Support": "Dukungan Administrasi",
  "Time Management": "Manajemen Waktu",
  "Problem Solving": "Pemecahan Masalah",
  "Team Coordination": "Koordinasi Tim",
  "Sales & Marketing": "Penjualan & Pemasaran",
  "Sales Negotiation": "Negosiasi Penjualan",
  "Product Knowledge": "Pengetahuan Produk",
  "Agricultural Products": "Produk Pertanian",
  "Food & Beverage Operations": "Operasional Makanan & Minuman",
  "Food Preparation": "Persiapan Makanan",
  "Customer Service": "Pelayanan Pelanggan",
  "Teamwork": "Kerja Sama Tim",
  "Food Service Sanitation": "Sanitasi Layanan Makanan",
  "Manufacturing Operations": "Operasional Manufaktur",
  "Product Packaging": "Pengemasan Produk",
  "Workplace Teamwork": "Kerja Sama di Tempat Kerja",
  "Work Discipline": "Disiplin Kerja",
  "Attention to Detail": "Ketelitian",
  "Experience": "Pengalaman",
  "Skills & Expertise": "Keahlian & Kompetensi",
  "Explore my professional skills and competencies across different fields. Select a category to discover my areas of expertise.": "Jelajahi keahlian dan kompetensi profesional saya di berbagai bidang. Pilih kategori untuk melihat bidang yang saya kuasai.",
  "Manufacturing & Production": "Manufaktur & Produksi",
  "Production processes, packaging, and workplace operations": "Proses produksi, pengemasan, dan operasional tempat kerja",
  "Operational Skills": "Keahlian Operasional",
  "Workplace Competencies": "Kompetensi Kerja",
  "Production Operations": "Operasional Produksi",
  "Manufacturing Processes": "Proses Manufaktur",
  "Food & Beverage Service": "Layanan Makanan & Minuman",
  "Food preparation, service operations, and customer experience": "Persiapan makanan, operasional layanan, dan pengalaman pelanggan",
  "Service Operations": "Operasional Layanan",
  "Service Competencies": "Kompetensi Layanan",
  "Interpersonal Communication": "Komunikasi Interpersonal",
  "Sales & Commercial": "Penjualan & Komersial",
  "Sales activities, product knowledge, and business communication": "Aktivitas penjualan, pengetahuan produk, dan komunikasi bisnis",
  "Sales Competencies": "Kompetensi Penjualan",
  "Commercial Competencies": "Kompetensi Komersial",
  "Agricultural Product Knowledge": "Pengetahuan Produk Pertanian",
  "Customer Relations": "Hubungan Pelanggan",
  "Administration & Creative": "Administrasi & Kreativitas",
  "Administrative assistance and creative visual development": "Dukungan administrasi dan pengembangan visual kreatif",
  "Administrative Competencies": "Kompetensi Administrasi",
  "Creative Competencies": "Kompetensi Kreatif",
  "Personal Assistance": "Asisten Pribadi",
  "Editing": "Penyuntingan",
  "Typography": "Tipografi",
  "Education": "Pendidikan",
  "Bachelor's Degree in Retail Management | Faculty of Economics and Business": "Sarjana Manajemen Ritel | Fakultas Ekonomi dan Bisnis",
  "Bachelor's degree in": "Program sarjana di bidang",
  "Bojonegoro University": "Universitas Bojonegoro",
  "Get to know more about my educational background and professional development.": "Kenali lebih jauh latar belakang pendidikan dan pengembangan profesional saya",
  "Retail Management": "Manajemen Ritel",
  "Business Management": "Manajemen Bisnis",
  "Certifications": "Sertifikasi",
  "Certificates, training programs, and academic achievements.": "Sertifikat, program pelatihan, dan pencapaian akademis",
  "Organizer:": "Penyelenggara:",
  "Description: Roamer Only": "Deskripsi: Khusus Roamer",
  "Capital Market School": "Sekolah Pasar Modal",
  "Activity: Capital Market School Program": "Kegiatan: Program Sekolah Pasar Modal",
  "Indonesia Stock Exchange": "Bursa Efek Indonesia",
  "Retail Department Video Competition": "Kompetisi Video Program Studi Manajemen Ritel",
  "Organizer: Retail Management Student Association, Bojonegoro University": "Penyelenggara: Himpunan Mahasiswa Manajemen Ritel, Universitas Bojonegoro",
  "Event: Retail Management Connect Vol. 1": "Acara: Manajemen Ritel Connect Vol. 1",
  "Public Speaking Training": "Pelatihan Public Speaking",
  "Student Advance Program": "Student Advance Program",
  "Organizer: Bojonegoro University": "Penyelenggara: Universitas Bojonegoro",
  "Program: Student Advance Program": "Program: Student Advance Program",
  "Even Semester 2024/2025": "Semester Genap 2024/2025",
  "Assessment: Satisfactory": "Penilaian: Memuaskan",
  "Certificate issued:": "Sertifikat diterbitkan:",
  "Active Participant": "Peserta Aktif",
  "Retail Management Connect Vol. 1": "Manajemen Ritel Connect Vol. 1",
  "Retail Management Student Association, Bojonegoro University": "Himpunan Mahasiswa Manajemen Ritel, Universitas Bojonegoro",
  "Activity: Retail Management Study Program Orientation 2024/2025": "Kegiatan: Orientasi Program Studi Manajemen Ritel 2024/2025",
  "Faculty Orientation Participant": "Peserta Orientasi Fakultas",
  "Faculty of Economics Study Orientation II": "Orientasi Studi Fakultas Ekonomi II",
  "Student Executive Board, Faculty of Economics, Bojonegoro University": "Badan Eksekutif Mahasiswa Fakultas Ekonomi, Universitas Bojonegoro",
  "Activity: Faculty of Economics Orientation II": "Kegiatan: Orientasi Fakultas Ekonomi II",
  "Event period:": "Periode acara:",
  "My Projects": "Proyek Saya",
  "List of my projects that I have done and": "Daftar proyek yang telah saya kerjakan dan",
  "currently working on.": "sedang saya kerjakan",
  "Hightlight": "Sorotan",
  "Highlight": "Sorotan",
  "Other Note Worthy Projects": "Proyek Lainnya",
  "Web Development": "Pengembangan Web",
  "AI & Machine Learning": "AI & Pembelajaran Mesin",
  "Other": "Lainnya",
  "Scroll Down": "Gulir ke Bawah",
  "More": "Detail",
  "Preview": "Pratinjau",
  "View In Archive": "Lihat Arsip",
  "Archive": "Arsip",
  "Year": "Tahun",
  "Title": "Judul",
  "Technology": "Teknologi",
  "Link": "Tautan",
  "Link to GitHub": "Tautan ke GitHub",
  "Link to project preview": "Tautan pratinjau proyek",
  "Project": "Proyek",
  "Source Code": "Kode Sumber",
  "Description": "Deskripsi",
  "Go back": "Kembali",
  "Page not found": "Halaman tidak ditemukan",
  "Go Back": "Kembali",
  "Want something like this?": "Ingin membuat sesuatu seperti ini?",
  "A brief introduction to my profesional journey.": "Sekilas tentang perjalanan profesional saya",
  "Go to Home section": "Buka bagian beranda",
  "Go to About section": "Buka bagian tentang saya",
  "Go to Projects section": "Buka bagian proyek",
  "Go to Contact section": "Buka bagian kontak",
  "Photo": "Foto",
  "Javanese Translation Website": "Situs Terjemahan Bahasa Jawa",
};

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-language");
    if (saved === "en" || saved === "id") {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = useCallback((nextLanguage) => {
    const next = nextLanguage === "id" ? "id" : "en";
    setLanguageState(next);
    window.localStorage.setItem("portfolio-language", next);
    document.documentElement.lang = next;
    document.documentElement.dataset.language = next;
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    window.localStorage.setItem("portfolio-language", language);
  }, [language]);

  const t = useCallback(
    (value) => {
      if (typeof value !== "string" || language === "en") return value;
      return idMessages[value] ?? value;
    },
    [language]
  );

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
