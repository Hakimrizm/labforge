/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'id';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Top Ribbon
    'ribbon.badge': 'Version 2.0 is live!',
    'ribbon.text': 'Informind Fest Vol. II — Clean Code Competition Release',
    'ribbon.cta': 'Explore tracks',

    // Navbar
    'nav.home': 'Landing',
    'nav.dashboard': 'Dashboard',
    'nav.curriculum': 'Curriculum',
    'nav.smartLab': 'Smart Lab',
    'nav.aiTutor': 'AI Tutor',
    'nav.analytics': 'Analytics',
    'nav.milestones': 'Milestones',
    'nav.instructor': 'Instructor Lab',
    'nav.admin': 'Admin Center',
    'nav.launchLab': 'Launch Lab',
    'nav.currentPersona': 'Current Persona',
    'nav.studentMode': 'Student Persona',
    'nav.studentDesc': 'Learn, code, & earn XP',
    'nav.instructorMode': 'Instructor Persona',
    'nav.instructorDesc': 'Author challenges & tests',
    'nav.adminMode': 'Admin Persona',
    'nav.adminDesc': 'Governance & RBAC controls',
    'nav.active': 'Active',
    'nav.streakDays': 'd streak',
    'nav.level': 'Lvl',
    'nav.realDb': 'Real Database',
    'nav.signInReal': 'Sign in / Real Account',
    'nav.signOut': 'Sign Out',
    'nav.firestoreConnected': 'Cloud Firestore Live',

    // Landing Hero
    'hero.badge': 'Version 2.0 is here! · Pathway to productivity',
    'hero.title1': 'Master Clean Code with',
    'hero.title2': 'Real-Time AI Mentorship',
    'hero.subtitle': 'Interactive curricula, sandboxed in-browser execution, and adaptive pedagogical analytics designed to forge world-class software engineers.',
    'hero.startFree': 'Start Learning Free',
    'hero.explore': 'Explore Pathways',
    'hero.trustedBy': 'TRUSTED BY INNOVATIVE ENGINEERING TEAMS & INSTITUTIONS',

    // Bento Features
    'bento.tag': 'Platform Architecture',
    'bento.heading': 'A complete pedagogical framework',
    'bento.subheading': 'Engineered to replace fragmented video courses with verified code execution and targeted AI guidance.',
    'bento.eco.title': 'Integration Ecosystem',
    'bento.eco.desc': 'Export solutions to Git repos, test against CI assertion patterns, and inspect runtime complexity.',
    'bento.goal.title': 'Goal Setting & Milestones',
    'bento.goal.desc': 'Maintain daily coding momentum with algorithmic streak tracking, XP milestones, and badge unlocks.',
    'bento.sandbox.title': 'Sandboxed In-Browser Execution',
    'bento.sandbox.desc': 'Zero-server execution in isolated Web Workers with strict 2500ms timeout watchdogs and zero-trust security.',
    'bento.mentor.title': 'Pedagogical Socratic AI Tutor',
    'bento.mentor.desc': 'Powered by Gemini 3.8 Flash to guide conceptual debugging with hints rather than leaking instant answers.',

    // Showcase
    'showcase.tag': 'Interactive Experience',
    'showcase.heading': 'Everything you need to master algorithms',
    'showcase.subheading': 'Experience browser-native execution paired with automated multi-case evaluation and instant feedback.',
    'showcase.tab1': 'Monaco Code Editor',
    'showcase.tab2': 'Multi-Case Verification',
    'showcase.tab3': 'Adaptive Mastery Formula',

    // Pricing
    'pricing.tag': 'Transparent Pricing',
    'pricing.heading': 'A plan for every stage of your journey',
    'pricing.subheading': 'Start free with zero credit card required. Upgrade as your team or institution scales.',
    'pricing.free': 'Free',
    'pricing.freeDesc': 'Perfect for beginners learning algorithms and clean coding basics.',
    'pricing.pro': 'Pro',
    'pricing.proDesc': 'For ambitious developers pursuing top-tier engineering roles.',
    'pricing.uni': 'University',
    'pricing.uniDesc': 'For classrooms, bootcamps, and enterprise engineering cohorts.',
    'pricing.popular': 'Most popular',
    'pricing.month': '/month',
    'pricing.getStarted': 'Get Started',

    // Testimonials
    'testi.tag': 'Learner Proof',
    'testi.heading': 'Loved by engineers & students worldwide',
    'testi.subheading': 'Discover how developers transformed their problem-solving discipline with LabForge.',

    // Pre-Footer
    'cta.title': 'Celebrate the joy of accomplishment',
    'cta.desc': 'Join thousands of engineers mastering algorithmic precision, clean architecture, and computer science foundations.',
    'cta.button': 'Start Learning Now — It\'s Free',

    // RBAC Guard
    'rbac.denied': 'Access Restricted',
    'rbac.instructorRequired': 'Instructor permissions are required to access Curriculum & Laboratory Management.',
    'rbac.adminRequired': 'Platform Administrator permissions are required to access System Control & RBAC Governance.',
    'rbac.switchToInstructor': 'Switch to Dr. Elena Rostova (Instructor)',
    'rbac.switchToAdmin': 'Switch to Marcus Chen (Admin)',
    'rbac.backToDashboard': 'Back to Student Dashboard',
    'rbac.roleExplanation': 'LabForge uses Role-Based Access Control (RBAC) to separate student learning from instructor curriculum authoring and system administration.',

    // Common Buttons
    'btn.back': 'Back',
    'btn.submit': 'Submit',
    'btn.cancel': 'Cancel',
    'btn.runTests': 'Run Tests',
    'btn.enroll': 'Enroll in Pathway',
    'btn.continue': 'Continue',
  },
  id: {
    // Top Ribbon
    'ribbon.badge': 'Versi 2.0 telah aktif!',
    'ribbon.text': 'Informind Fest Vol. II — Rilis Kompetisi Clean Code',
    'ribbon.cta': 'Jelajahi jalur',

    // Navbar
    'nav.home': 'Beranda',
    'nav.dashboard': 'Dasbor',
    'nav.curriculum': 'Kurikulum',
    'nav.smartLab': 'Lab Koding',
    'nav.aiTutor': 'Tutor AI',
    'nav.analytics': 'Analitik',
    'nav.milestones': 'Prestasi',
    'nav.instructor': 'Lab Instruktur',
    'nav.admin': 'Pusat Admin',
    'nav.launchLab': 'Mulai Lab',
    'nav.currentPersona': 'Profil Pengguna',
    'nav.studentMode': 'Peran Siswa',
    'nav.studentDesc': 'Belajar, koding, & raih XP',
    'nav.instructorMode': 'Peran Instruktur',
    'nav.instructorDesc': 'Buat soal koding & kasus uji',
    'nav.adminMode': 'Peran Administrator',
    'nav.adminDesc': 'Kelola pengguna & hak akses',
    'nav.active': 'Aktif',
    'nav.streakDays': 'h streak',
    'nav.level': 'Lvl',
    'nav.realDb': 'Database Real',
    'nav.signInReal': 'Masuk Akun Real',
    'nav.signOut': 'Keluar Akun',
    'nav.firestoreConnected': 'Cloud Firestore Terhubung',

    // Landing Hero
    'hero.badge': 'Versi 2.0 telah hadir! · Jalur menuju produktivitas',
    'hero.title1': 'Kuasai Clean Code dengan',
    'hero.title2': 'Bimbingan AI Real-Time',
    'hero.subtitle': 'Kurikulum interaktif, eksekusi kode terisolasi di browser, dan analitik pedagogis adaptif untuk mencetak software engineer kelas dunia.',
    'hero.startFree': 'Mulai Belajar Gratis',
    'hero.explore': 'Jelajahi Kurikulum',
    'hero.trustedBy': 'DIPERCAYA OLEH TIM ENGINEERING & INSTITUSI TEKNOLOGI TERKEMUKA',

    // Bento Features
    'bento.tag': 'Arsitektur Platform',
    'bento.heading': 'Kerangka Pedagogis Lengkap',
    'bento.subheading': 'Dirancang untuk menggantikan video tutorial pasif dengan eksekusi kode nyata dan bimbingan AI terarah.',
    'bento.eco.title': 'Integrasi Ekosistem',
    'bento.eco.desc': 'Ekspor solusi ke repositori Git, uji dengan pola assertion CI, dan audit kompleksitas waktu algoritma.',
    'bento.goal.title': 'Target & Konsistensi',
    'bento.goal.desc': 'Bangun kebiasaan koding konsisten dengan pelacak streak harian, capaian XP, dan pembukaan lencana prestasi.',
    'bento.sandbox.title': 'Eksekusi Sandboxed Aman di Browser',
    'bento.sandbox.desc': 'Eksekusi tanpa server dalam thread Web Worker terisolasi dengan timeout 2500ms dan standar keamanan zero-trust.',
    'bento.mentor.title': 'Mentor AI Sokrates Pedagogis',
    'bento.mentor.desc': 'Ditenagai Gemini 3.8 Flash untuk membimbing pemecahan masalah dengan petunjuk logis tanpa membocorkan jawaban.',

    // Showcase
    'showcase.tag': 'Pengalaman Interaktif',
    'showcase.heading': 'Semua yang Anda butuhkan untuk menguasai algoritma',
    'showcase.subheading': 'Rasakan pengalaman koding native di browser dengan evaluasi multi-test otomatis dan umpan balik instan.',
    'showcase.tab1': 'Editor Kode Monaco',
    'showcase.tab2': 'Verifikasi Multi-Test',
    'showcase.tab3': 'Formula Penguasaan Adaptif',

    // Pricing
    'pricing.tag': 'Harga Transparan',
    'pricing.heading': 'Pilihan paket untuk setiap jenjang belajar',
    'pricing.subheading': 'Mulai gratis tanpa perlu kartu kredit. Tingkatkan paket sesuai kebutuhan tim atau universitas Anda.',
    'pricing.free': 'Gratis',
    'pricing.freeDesc': 'Sangat cocok untuk pemula yang ingin mempelajari algoritma dan clean code.',
    'pricing.pro': 'Pro',
    'pricing.proDesc': 'Untuk developer berambisi tinggi yang bersiap menghadapi seleksi engineering.',
    'pricing.uni': 'Universitas',
    'pricing.uniDesc': 'Untuk kelas kampus, bootcamp, dan pelatihan engineering perusahaan.',
    'pricing.popular': 'Paling Populer',
    'pricing.month': '/bulan',
    'pricing.getStarted': 'Mulai Sekarang',

    // Testimonials
    'testi.tag': 'Bukti Pembelajar',
    'testi.heading': 'Dipercaya oleh ribuan developer & mahasiswa',
    'testi.subheading': 'Pelajari bagaimana LabForge membantu mereka mempertajam logika koding dan disiplin clean code.',

    // Pre-Footer
    'cta.title': 'Rayakan kepuasan menyelesaikan tantangan kode',
    'cta.desc': 'Bergabunglah bersama ribuan developer dalam menguasai ketepatan algoritma, clean code, dan pondasi ilmu komputer.',
    'cta.button': 'Mulai Belajar Sekarang — 100% Gratis',

    // RBAC Guard
    'rbac.denied': 'Akses Dibatasi',
    'rbac.instructorRequired': 'Hak akses Instruktur diperlukan untuk mengelola Kurikulum & Laboratorium Koding.',
    'rbac.adminRequired': 'Hak akses Administrator Platform diperlukan untuk mengakses Pengaturan Sistem & Tata Kelola RBAC.',
    'rbac.switchToInstructor': 'Beralih ke Dr. Elena Rostova (Instruktur)',
    'rbac.switchToAdmin': 'Beralih ke Marcus Chen (Admin)',
    'rbac.backToDashboard': 'Kembali ke Dasbor Siswa',
    'rbac.roleExplanation': 'LabForge menerapkan Role-Based Access Control (RBAC) ketat untuk membedakan mode belajar siswa, pembuatan materi instruktur, dan administrasi sistem.',

    // Common Buttons
    'btn.back': 'Kembali',
    'btn.submit': 'Kirim',
    'btn.cancel': 'Batal',
    'btn.runTests': 'Jalankan Pengujian',
    'btn.enroll': 'Daftar Jalur Belajar',
    'btn.continue': 'Lanjutkan',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (key: string) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('labforge_lang');
    return (saved === 'id' || saved === 'en') ? saved : 'en';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('labforge_lang', newLang);
    } catch (_) {
      // safe fallback
    }
  };

  const t = (key: string): string => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
