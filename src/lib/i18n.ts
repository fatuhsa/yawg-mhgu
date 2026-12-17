export type Locale = 'en' | 'id' | 'es';

export const LOCALES: { code: Locale; label: string; nativeName: string; ogLocale: string }[] = [
  { code: 'en', label: 'EN', nativeName: 'English', ogLocale: 'en_US' },
  { code: 'id', label: 'ID', nativeName: 'Bahasa Indonesia', ogLocale: 'id_ID' },
  { code: 'es', label: 'ES', nativeName: 'Español', ogLocale: 'es_ES' },
];

export const SITE_URL = 'https://yawg-mhgu.vercel.app';

export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return normalized;
  return normalized === '/' ? `/${locale}` : `/${locale}${normalized}`;
}

export function stripLocalePrefix(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  for (const loc of ['id', 'es'] as const) {
    if (clean === `/${loc}`) return '/';
    if (clean.startsWith(`/${loc}/`)) return clean.slice(loc.length + 1);
  }
  return clean;
}

export function switchLocaleHref(pathname: string, target: Locale): string {
  const basePath = stripLocalePrefix(pathname);
  return localePath(target, basePath);
}

export interface UiStrings {
  siteTagline: string;
  allWeapons: string;
  credits: string;
  creditsTitle: string;
  creditsSubtitle: string;
  searchPlaceholder: string;
  searchShort: string;
  searchEmpty: string;
  searchHintDesktop: string;
  searchQuickJump: string;
  onThisPage: string;
  jumpToSection: string;
  sectionsCount: (n: number) => string;
  chooseStyle: string;
  showAll: string;
  oneByOne: string;
  shortSectionLabels: Record<'overview' | 'styles' | 'arts' | 'builds', string>;
  previous: string;
  next: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDesc: string;
  heroStats: string;
  weaponsCount: (n: number) => string;
  badgeWeapons: string;
  badgeStyles: string;
  badgeBuilds: string;
  aboutSiteHeading: string;
  aboutSiteTitle: string;
  aboutSiteDesc: string;
  browseAllWeapons: string;
  originalGuidesHeading: string;
  awesomeosityDesc: string;
  originalMirror: string;
  calcTitle: string;
  calcDesc: string;
  openCalc: string;
  allSourcesHeading: string;
  allSourcesIntro: string;
  readGuide: string;
  originalFile: string;
  all6Styles: string;
  eightFortes: string;
  language: string;
  communityModsHeading: string;
  communityModLabel: string;
  wildsLsModDesc: string;
  msTonfaModDesc: string;
  viewModRepo: string;
  gameAssetsHeading: string;
  mhgenDbTitle: string;
  mhgenDbDesc: string;
  viewAssetsRepo: string;
}

export const UI_STRINGS: Record<Locale, UiStrings> = {
  en: {
    siteTagline: 'Yet Another Weapon Guide (YAWG) for Monster Hunter Generations Ultimate (MHGU) — controls, Hunting Styles, Hunter Arts, and Low Rank to Endgame builds.',
    allWeapons: 'All Weapons',
    credits: 'Credits',
    creditsTitle: 'Credits & Sources',
    creditsSubtitle: "Built to make Awesomeosity's MHGU weapon guides fast and easy to read on any screen.",
    searchPlaceholder: 'Search weapons, styles, skills, monsters...',
    searchShort: 'Search weapons, skills...',
    searchEmpty: 'No guides found for',
    searchHintDesktop: '↑↓ Move · ↵ Open · Esc Close',
    searchQuickJump: 'Quick jump across all weapons',
    onThisPage: 'On This Page',
    jumpToSection: 'Jump to section',
    sectionsCount: (n) => `${n} sections`,
    chooseStyle: 'Choose a Style',
    showAll: 'Show all styles',
    oneByOne: 'Single style',
    shortSectionLabels: {
      overview: 'Overview',
      styles: 'Styles',
      arts: 'Arts',
      builds: 'Builds',
    },
    previous: 'Previous',
    next: 'Next',
    heroEyebrow: 'Monster Hunter Generations Ultimate',
    heroTitle: 'Yet Another Weapon Guide',
    heroDesc: 'Pick your weapon to learn the controls, best Hunting Styles, Hunter Arts, and gear builds from Low Rank to Endgame.',
    heroStats: '14 weapons + Prowler + 2 Mods · 6 styles · LR to Endgame',
    weaponsCount: (n) => (n === 1 ? '1 weapon' : `${n} weapons`),
    badgeWeapons: '14 Weapons + Prowler',
    badgeStyles: '6 Hunting Styles',
    badgeBuilds: 'LR → Endgame Builds',
    aboutSiteHeading: 'About This Website',
    aboutSiteTitle: 'YAWG MHGU Web',
    aboutSiteDesc: 'Community-friendly web edition of the Yet Another Weapon Guide series, maintained on GitHub.',
    browseAllWeapons: 'Browse All Weapons',
    originalGuidesHeading: 'Original Guides & Tools',
    awesomeosityDesc: 'Creator and author of the Yet Another Weapon Guide series for Monster Hunter Generations Ultimate.',
    originalMirror: 'Original Mirror',
    calcTitle: 'Damage Calculator (YADC)',
    calcDesc: 'Official companion damage & set calculator by Awesomeosity for MHGU.',
    openCalc: 'Open Calculator',
    allSourcesHeading: 'All 15 Source Guides',
    allSourcesIntro: 'Every guide below comes from Awesomeosity/YAWGs. Tap any weapon to read it here or open the original file.',
    readGuide: 'Read Guide',
    originalFile: 'Original File',
    all6Styles: 'All 6 Styles',
    eightFortes: '8 Fortes',
    language: 'Language',
    communityModsHeading: 'Community Mods',
    communityModLabel: 'Community Mod',
    wildsLsModDesc: "Ports Monster Hunter Wilds Long Sword moveset & Lingyue Boost Bracer to MHGU Recomp / Switch Forge across all 6 styles, built by zeta233 (based on Akumi-xu's MHW LS port).",
    msTonfaModDesc: 'Brings Monster Hunter Frontier Magnet Spike (Cutting & Impact forms, Marker/Pin, Magnetise) and Tonfa (Short/Long modes, EX Evade, Ryuki, Sengoku Kenbu) to Windows x64 MHGURecomp 0.18.0, built by 403JT.',
    viewModRepo: 'View Mod Repo',
    gameAssetsHeading: 'In-Game Icons & Assets',
    mhgenDbTitle: 'Gathering Hall Studios — MHGenDatabase (MHGUDB)',
    mhgenDbDesc: 'Official Monster Hunter Generations Ultimate weapon and Palico icons sourced from the open-source MHGenDatabase project (MIT License). Original game icons and Monster Hunter IP belong to Capcom Co., Ltd.',
    viewAssetsRepo: 'View MHGenDatabase',
  },
  id: {
    siteTagline: 'Panduan lengkap Yet Another Weapon Guide (YAWG) Monster Hunter Generations Ultimate (MHGU) dalam Bahasa Indonesia — kontrol, Hunting Style, Hunter Arts, dan build Low Rank hingga Endgame.',
    allWeapons: 'Semua Senjata',
    credits: 'Kredit',
    creditsTitle: 'Kredit & Sumber',
    creditsSubtitle: 'Dibuat agar panduan senjata MHGU karya Awesomeosity mudah dibaca dan cepat diakses di layar apa pun.',
    searchPlaceholder: 'Cari senjata, style, skill, monster...',
    searchShort: 'Cari senjata, skill...',
    searchEmpty: 'Tidak ditemukan panduan untuk',
    searchHintDesktop: '↑↓ Pilih · ↵ Buka · Esc Tutup',
    searchQuickJump: 'Lompat cepat ke semua senjata',
    onThisPage: 'Di Halaman Ini',
    jumpToSection: 'Lompat ke bagian',
    sectionsCount: (n) => `${n} bagian`,
    chooseStyle: 'Pilih Style',
    showAll: 'Lihat semua style',
    oneByOne: 'Satu style',
    shortSectionLabels: {
      overview: 'Ringkasan',
      styles: 'Style',
      arts: 'Arts',
      builds: 'Build',
    },
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    heroEyebrow: 'Monster Hunter Generations Ultimate',
    heroTitle: 'Yet Another Weapon Guide',
    heroDesc: 'Pilih senjatamu untuk mempelajari kontrol, Hunting Style terbaik, Hunter Arts, serta progresi gear dari Low Rank sampai Endgame.',
    heroStats: '14 senjata + Prowler + 2 Mod · 6 style · LR hingga Endgame',
    weaponsCount: (n) => `${n} senjata`,
    badgeWeapons: '14 Senjata + Prowler',
    badgeStyles: '6 Hunting Style',
    badgeBuilds: 'Build LR → Endgame',
    aboutSiteHeading: 'Tentang Situs Ini',
    aboutSiteTitle: 'YAWG MHGU Web',
    aboutSiteDesc: 'Edisi web ramah pengguna dari seri Yet Another Weapon Guide yang dikelola secara terbuka di GitHub.',
    browseAllWeapons: 'Lihat Semua Senjata',
    originalGuidesHeading: 'Panduan Asli & Alat Pendukung',
    awesomeosityDesc: 'Pembuat dan penulis seri Yet Another Weapon Guide untuk Monster Hunter Generations Ultimate.',
    originalMirror: 'Mirror Asli',
    calcTitle: 'Kalkulator Damage (YADC)',
    calcDesc: 'Kalkulator damage dan armor set resmi pendamping MHGU karya Awesomeosity.',
    openCalc: 'Buka Kalkulator',
    allSourcesHeading: 'Semua 15 Dokumen Sumber',
    allSourcesIntro: 'Seluruh panduan di bawah bersumber dari Awesomeosity/YAWGs. Ketuk senjata mana saja untuk membaca di sini atau membuka file aslinya.',
    readGuide: 'Baca Panduan',
    originalFile: 'File Asli',
    all6Styles: '6 Style Lengkap',
    eightFortes: '8 Forte',
    language: 'Bahasa',
    communityModsHeading: 'Mod Komunitas',
    communityModLabel: 'Community Mod',
    wildsLsModDesc: 'Porting moveset Long Sword Monster Hunter Wilds & ekspansi Lingyue Boost Bracer untuk MHGU Recomp / Switch Forge di seluruh 6 style, karya zeta233 (berbasis port MHW LS oleh Akumi-xu).',
    msTonfaModDesc: 'Menghadirkan Magnet Spike (Cutting & Impact form, Marker/Pin, Magnetise) dan Tonfa (Short/Long Mode, EX Evade, Ryuki, Sengoku Kenbu) dari Monster Hunter Frontier ke Windows x64 MHGURecomp 0.18.0, karya 403JT.',
    viewModRepo: 'Buka Repo Mod',
    gameAssetsHeading: 'Ikon & Aset In-Game',
    mhgenDbTitle: 'Gathering Hall Studios — MHGenDatabase (MHGUDB)',
    mhgenDbDesc: 'Ikon senjata dan Palico asli Monster Hunter Generations Ultimate bersumber dari proyek open-source MHGenDatabase (Lisensi MIT). Ikon game asli dan kekayaan intelektual Monster Hunter adalah milik Capcom Co., Ltd.',
    viewAssetsRepo: 'Buka MHGenDatabase',
  },
  es: {
    siteTagline: 'Guía completa Yet Another Weapon Guide (YAWG) de Monster Hunter Generations Ultimate (MHGU) en español — controles, Hunting Styles, Hunter Arts y builds desde Low Rank hasta Endgame.',
    allWeapons: 'Todas las Armas',
    credits: 'Créditos',
    creditsTitle: 'Créditos y Fuentes',
    creditsSubtitle: 'Creado para que las guías de armas de MHGU de Awesomeosity sean rápidas y fáciles de leer en cualquier pantalla.',
    searchPlaceholder: 'Buscar armas, styles, skills, monstruos...',
    searchShort: 'Buscar armas, skills...',
    searchEmpty: 'No se encontraron guías para',
    searchHintDesktop: '↑↓ Mover · ↵ Abrir · Esc Cerrar',
    searchQuickJump: 'Salto rápido entre todas las armas',
    onThisPage: 'En esta página',
    jumpToSection: 'Ir a una sección',
    sectionsCount: (n) => `${n} secciones`,
    chooseStyle: 'Elige un Style',
    showAll: 'Ver todos los styles',
    oneByOne: 'Un style',
    shortSectionLabels: {
      overview: 'Resumen',
      styles: 'Styles',
      arts: 'Arts',
      builds: 'Builds',
    },
    previous: 'Anterior',
    next: 'Siguiente',
    heroEyebrow: 'Monster Hunter Generations Ultimate',
    heroTitle: 'Yet Another Weapon Guide',
    heroDesc: 'Elige tu arma para aprender los controles, los mejores Hunting Styles, Hunter Arts y progresión de equipo desde Low Rank hasta Endgame.',
    heroStats: '14 armas + Prowler + 2 Mods · 6 styles · LR a Endgame',
    weaponsCount: (n) => (n === 1 ? '1 arma' : `${n} armas`),
    badgeWeapons: '14 Armas + Prowler',
    badgeStyles: '6 Hunting Styles',
    badgeBuilds: 'Builds LR → Endgame',
    aboutSiteHeading: 'Sobre este sitio',
    aboutSiteTitle: 'YAWG MHGU Web',
    aboutSiteDesc: 'Edición web comunitaria de la serie Yet Another Weapon Guide, mantenida en GitHub.',
    browseAllWeapons: 'Ver Todas las Armas',
    originalGuidesHeading: 'Guías Originales y Herramientas',
    awesomeosityDesc: 'Creador y autor de la serie Yet Another Weapon Guide para Monster Hunter Generations Ultimate.',
    originalMirror: 'Mirror Original',
    calcTitle: 'Calculadora de Daño (YADC)',
    calcDesc: 'Calculadora oficial de daño y sets de armadura creada por Awesomeosity para MHGU.',
    openCalc: 'Abrir Calculadora',
    allSourcesHeading: 'Las 15 Guías Fuente',
    allSourcesIntro: 'Todas las guías provienen de Awesomeosity/YAWGs. Toca cualquier arma para leerla aquí o abrir el archivo original.',
    readGuide: 'Leer Guía',
    originalFile: 'Archivo Original',
    all6Styles: 'Los 6 Styles',
    eightFortes: '8 Fortes',
    language: 'Idioma',
    communityModsHeading: 'Mods Comunitarios',
    communityModLabel: 'Community Mod',
    wildsLsModDesc: 'Port del moveset de Long Sword de Monster Hunter Wilds y la expansión Lingyue Boost Bracer para MHGU Recomp / Switch Forge en los 6 styles, por zeta233 (basado en el port MHW LS de Akumi-xu).',
    msTonfaModDesc: 'Lleva Magnet Spike (formas Cutting e Impact, Marker/Pin, Magnetise) y Tonfa (modos Short/Long, EX Evade, Ryuki, Sengoku Kenbu) de Monster Hunter Frontier a Windows x64 MHGURecomp 0.18.0, por 403JT.',
    viewModRepo: 'Ver Repo del Mod',
    gameAssetsHeading: 'Iconos y Recursos del Juego',
    mhgenDbTitle: 'Gathering Hall Studios — MHGenDatabase (MHGUDB)',
    mhgenDbDesc: 'Iconos oficiales de armas y Palico de Monster Hunter Generations Ultimate obtenidos del proyecto de código abierto MHGenDatabase (Licencia MIT). Los iconos originales y la propiedad intelectual de Monster Hunter pertenecen a Capcom Co., Ltd.',
    viewAssetsRepo: 'Ver MHGenDatabase',
  },
};
