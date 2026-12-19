import type { Project } from './types';

/**
 * Projects — verified from Anwar's CV (public/resume/Anwar_Alam_Full_Stack_Web_Developer_Dubai_CV.pdf)
 * and the live links on https://iamanwaralam.github.io. Descriptions are
 * recruiter-focused and factual. Missing live URLs / screenshots are TODOs
 * (see docs/TODO.md) — cards simply omit links that aren't available yet.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'netcurb',
    title: 'Netcurb — Per-App Internet Firewall',
    description:
      'Designed and built Netcurb, a per-app internet firewall for Android, Linux and Windows from one Kotlin Multiplatform codebase. Block Wi-Fi or mobile data for any app, with one tap — no root and no data collected. Live on Google Play and the Microsoft Store, and released for Linux (.deb, .rpm, Arch).',
    tech: [
      'Kotlin Multiplatform',
      'Compose Multiplatform',
      'Android VpnService',
      'nftables',
      'Windows Firewall',
      'Swift',
      'GitHub Actions',
    ],
    category: 'Mobile',
    status: 'Live on Google Play and the Microsoft Store, and released for Linux.',
    stores: [
      { store: 'google-play', href: 'https://play.google.com/store/apps/details?id=com.techsavvyhelp.netcurb' },
      { store: 'microsoft', href: 'https://apps.microsoft.com/detail/9NRSVQMXJ23W' },
      // GitHub release pages: update the tags when a new version is released.
      { store: 'windows', href: 'https://github.com/iamanwaralam/netcurb-releases/releases/tag/windows-v1.1.2' },
      { store: 'linux', href: 'https://github.com/iamanwaralam/netcurb-releases/releases/tag/linux-v1.1.2' },
    ],
    featured: true,
    image: '/projects/netcurb.jpg',
  },
  {
    slug: 'letseditpdf',
    title: 'LetsEditPDF — Private PDF Toolkit',
    description:
      'Designed and built LetsEditPDF, a free toolkit of 80 PDF and image tools — edit, sign, merge, compress, OCR, redact, convert — that run entirely in the browser, so files never leave the device. Next.js and TypeScript, with PDF processing, OCR and encryption done client-side.',
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'pdf-lib', 'PDF.js', 'Tesseract.js', 'SEO'],
    category: 'Web',
    status: 'Live at letseditpdf.com.',
    liveUrl: 'https://letseditpdf.com',
    featured: true,
    image: '/projects/letseditpdf.jpg',
  },
  {
    slug: 'dualfon',
    title: 'Dualfon — Data or Calls Only',
    description:
      'Designed and built Dualfon, an Android app that switches a phone between three modes with one tap: Data (internet on, every call blocked), Calls (calls on, internet off) and Both. Native Kotlin and Jetpack Compose across 16 modules, built on Android’s call screening and call redirection roles, with no internet permission and no data collected. In closed testing on Google Play.',
    tech: ['Kotlin', 'Jetpack Compose', 'Android', 'Hilt', 'Room', 'Call Screening API', 'GitHub Actions'],
    category: 'Mobile',
    status: 'In closed testing on Google Play.',
    featured: true,
    image: '/projects/dualfon.jpg',
  },
  {
    slug: 'akiuae',
    title: 'AKIUAE Corporate Website',
    description:
      'Rebuilt a Dubai distributor’s corporate site as a Next.js 14 application with 32 statically generated routes, then led a zero-downtime DNS & hosting migration from GoDaddy to a cloud hosting platform — improving load performance and Core Web Vitals with no email interruption.',
    tech: ['Next.js 14', 'Web Hosting', 'SEO', 'GA4'],
    category: 'Web',
    liveUrl: 'https://akiuae.com',
    featured: true,
    image: '/projects/akiuae.jpg',
  },
  {
    slug: 'esthica',
    title: 'Esthica — Shopify Store',
    description:
      'Built and manage the Esthica e-commerce store on Shopify as part of AK International’s work for the UAE beauty brand — theme design and updates, full product catalog maintenance, payment-gateway support, and ongoing marketing and social media management.',
    tech: ['Shopify', 'Payment Integration', 'E-commerce'],
    category: 'E-commerce',
    liveUrl: 'https://esthica.com',
    featured: true,
    image: '/projects/esthica.jpg',
  },
  {
    slug: 'beatryx',
    title: 'Beatryx — Headless Storefront',
    description:
      'Built a Next.js headless storefront for Beatryx as part of AK International’s work, with checkout integrated into the Esthica Shopify backend — combining a bespoke front-end experience with Shopify’s commerce engine.',
    tech: ['Next.js', 'Shopify Headless', 'TypeScript'],
    category: 'E-commerce',
    liveUrl: 'https://beatryx.com',
    featured: true,
    image: '/projects/beatryx.jpg',
  },
  {
    slug: 'flavor-and-figures',
    title: 'Flavor & Figures',
    description:
      'Developed a fast, SEO-friendly Next.js content platform for Flavor & Figures, a Dubai food media channel.',
    tech: ['Next.js', 'Content Platform', 'SEO'],
    category: 'Web',
    liveUrl: 'https://flavorandfigures.com',
    image: '/projects/flavor-and-figures.jpg',
  },
  {
    slug: 'r3hrs',
    title: 'R3 — Hair Revitalizing Spray',
    description:
      'Migrated R3’s hair-revitalizing product site from WordPress to Next.js — a peptide-based follicle recovery brand built around Redensyl®, AnaGain™, and Baicapil™ actives, rebuilt for speed and easier content updates.',
    tech: ['Next.js', 'WordPress Migration', 'SEO'],
    category: 'Web',
    liveUrl: 'https://r3hrs.com',
    image: '/projects/r3hrs.jpg',
  },
  {
    slug: 'ceovia',
    title: 'Ceovia — Wellness System',
    description:
      'Rebuilt Ceovia’s 90-day wellness supplement site from WordPress to Next.js — a Himalayan Sea Buckthorn-based daily wellness system with a premium, editorial product presentation.',
    tech: ['Next.js', 'WordPress Migration', 'SEO'],
    category: 'Web',
    liveUrl: 'https://ceovia.com',
    image: '/projects/ceovia.jpg',
  },
  {
    slug: 'skinin',
    title: 'Skinin — Micro-Needling System',
    description:
      'Migrated Skinin’s professional micro-needling device site from WordPress to Next.js — a clinical collagen-induction system site covering technology, treatment protocol, and professional resources.',
    tech: ['Next.js', 'WordPress Migration', 'SEO'],
    category: 'Web',
    liveUrl: 'https://www.skinin.org',
    image: '/projects/skinin.jpg',
  },
  {
    slug: 'prizmah',
    title: 'Prizmah — PRP System',
    description:
      'Rebuilt Prizmah’s autologous platelet-rich plasma (PRP/PRF) device site from WordPress to Next.js — covering technology, clinical applications, and compliance credentials (cGMP, ISO 13485, ISO 9001).',
    tech: ['Next.js', 'WordPress Migration', 'SEO'],
    category: 'Web',
    liveUrl: 'https://prizmah.com',
    image: '/projects/prizmah.jpg',
  },
  {
    slug: 'lapromed',
    title: 'Lapromed — Liposuction Cannulas',
    description:
      'Rebuilt Lapromed’s surgical cannula and accessories site from WordPress to Next.js — covering its full liposuction cannula and hub-connection range, cleaning & care guidance, and resources for surgeons and clinics.',
    tech: ['Next.js', 'WordPress Migration', 'SEO'],
    category: 'Web',
    liveUrl: 'https://lapromed.com',
    image: '/projects/lapromed.jpg',
  },
  {
    slug: 'alameerali',
    title: 'AmeerAli — Luxury Gifting',
    description:
      'Built a Next.js e-commerce site for AmeerAli, a luxury personalized gifting brand — custom bags, premium perfumes, and corporate gifting, serving both retail and wholesale buyers with worldwide delivery.',
    tech: ['Next.js', 'E-commerce', 'SEO'],
    category: 'E-commerce',
    liveUrl: 'https://alameerali.com',
    image: '/projects/alameerali.jpg',
  },
  {
    slug: 'techsavvyhelp',
    title: 'TechSavvyHelp — Windows troubleshooting & online safety guides',
    description:
      'I founded and run TechSavvyHelp, a WordPress and Elementor site publishing step-by-step fixes for Windows 11 problems, monthly Windows Update known-issue coverage, and practical guides to spotting online scams, including UAE-specific ones.',
    tech: ['WordPress', 'Elementor', 'SEO', 'Content Strategy', 'PHP'],
    category: 'Web',
    liveUrl: 'https://techsavvyhelp.com',
    image: '/projects/techsavvyhelp.jpg',
  },
  {
    slug: 'mesoage',
    title: 'MesoAge — Mesotherapy Products',
    description:
      'Built a Next.js site for MesoAge, an aesthetic mesotherapy product line for professional practitioners and clinics — covering treatments, ingredients, and equipment.',
    tech: ['Next.js', 'SEO'],
    category: 'Web',
    liveUrl: 'https://mesoage.com',
    image: '/projects/mesoage.jpg',
  },
  {
    slug: 'google-play-apps',
    title: 'Google Play Apps',
    description:
      'Developed and published Android apps (Java, Flutter) on Google Play, including Islamic utility apps for international users, with legacy Java apps migrated to Flutter on Firebase (Realtime DB, Auth, Analytics).',
    tech: ['Flutter', 'Dart', 'Android (Java)', 'Firebase'],
    category: 'Mobile',
    githubUrl: 'https://github.com/iamanwaralam',
  },
];
