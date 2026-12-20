import {
  CatalogItem,
  CertificationItem,
  DeveloperProfile,
  ProjectItem,
  YouTubeVideoItem,
} from '@/src/types/portfolio';

/**
 * ALL PRESERVED UPLOADED ASSETS (DO NOT DELETE, OVERWRITE, OR RENAME)
 * -------------------------------------------------------------------
 * 1. REAL_PHOTO_1_URL & REAL_PHOTO_2_URL:
 *    Original real photographs of Rudra Kushwaha.
 * 2. MASKED_PORTRAIT_URL:
 *    Main website logo, circular navbar avatar, favicon & branding identity.
 * 3. VORK_BANNER_URL:
 *    Developer profile cover/banner ONLY (never used as primary logo).
 * 4. GOOGLE_CERT_URL:
 *    Original Google AI-Powered Performance Ads Certification (unmodified).
 */
export const REAL_PHOTO_1_URL =
  '/assets/aistudio/file_00000000c10c8207be73761574a746cb_0b396df3.png';

export const REAL_PHOTO_2_URL =
  '/assets/aistudio/file_00000000a4f882119d0c3aa99af3bb11_9329d000.png';

export const MASKED_PORTRAIT_URL =
  '/assets/aistudio/IMG_b44d4fae-2eda-46a3-91a2-eaeb96738e06_a3476729.png';

export const VORK_BANNER_URL =
  '/assets/aistudio/IMG_8b1bcc00-894b-44aa-abb5-05700afb2851_7d017b77.png';

export const GOOGLE_CERT_URL =
  '/assets/aistudio/IMG_b6a4a4ec-58b8-46ec-a24f-ce0d30d678ba_97122e94.png';

export const DEVELOPER_PROFILE: DeveloperProfile = {
  name: 'Rudra Kushwaha',
  brandName: 'VORK',
  handle: '@vo-rk',
  age: 15,
  schoolClass: 'Class 7',
  location: 'Dhanbad, Jharkhand, India',
  headline: 'Mobile-First AI Developer, App & Game Creator',
  shortIntro:
    'Building focused Android apps, mobile games, and AI-driven digital experiences from Dhanbad, Jharkhand — sharing my creator journey under VORK (@vo-rk).',
  bio:
    'I am Rudra Kushwaha, a 15-year-old Class 7 student from Dhanbad, Jharkhand, India. With an entrepreneurial mindset and a mobile-first workflow, I design and build Android apps, games, and practical tools under my creator identity VORK (@vo-rk).',
  philosophy:
    'Good software should feel fast, honest, and easy to reach. Every page on this static hub puts the work first — clear metadata, responsive touch ergonomics, zero forced sign-in walls, and transparent release information.',
  interests: [
    'Mobile-First AI Development',
    'Android App & Game Design',
    'Interactive 3D Web Experiences',
    'YouTube Devlogs & Tutorials',
  ],
  portraitUrl: MASKED_PORTRAIT_URL,
  realPhotos: [
    {
      src: REAL_PHOTO_1_URL,
      alt: 'Original real photograph of Rudra Kushwaha wearing a dark green t-shirt',
      caption: 'Rudra Kushwaha',
      subcaption: 'Original Photograph · Dhanbad, Jharkhand',
    },
    {
      src: REAL_PHOTO_2_URL,
      alt: 'Original real photograph of Rudra Kushwaha at his study desk in Dhanbad, Jharkhand',
      caption: 'Study & Build Desk',
      subcaption: '15 years old · Class 7 student',
    },
  ],
  bannerUrl: VORK_BANNER_URL,
  youtubeChannelUrl: 'https://youtube.com/@vo-rk?si=1gLDXgLGkP6t5S8E',
  youtubeChannelDescription:
    'Official YouTube channel of Rudra Kushwaha (@vo-rk), featuring app building walkthroughs, mobile game design previews, AI workflow clips, and creator Shorts.',
  googleBusinessProfileUrl: 'https://share.google/Ogz3jBW3RUkTWwotf',
  skills: [
    {
      title: 'Apps & Mobile',
      items: ['Mobile-First AI Workflows', 'Android App Design', 'APK Packaging', 'Responsive UI/UX'],
    },
    {
      title: 'Game Design',
      items: ['Mobile Game Design', 'Gameplay Prototyping', 'Touch Controls', 'Visual Direction'],
    },
    {
      title: 'Web & 3D',
      items: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js / WebGL'],
    },
    {
      title: 'Creator & Growth',
      items: ['YouTube Creation (@vo-rk)', 'Google AI-Powered Performance Ads', 'Technical Demos'],
    },
  ],
};

/**
 * Local static Apps catalog.
 * Add verified Android app releases here (zero fake apps, downloads, or ratings).
 */
export const APPS_DATA: CatalogItem[] = [];

/**
 * Local static Games catalog.
 * Add verified Android game releases here (zero fake games, downloads, or ratings).
 */
export const GAMES_DATA: CatalogItem[] = [];

/**
 * Development Projects ONLY (completely separate from YouTube).
 * Includes real projects built inside this repository and automatically combines
 * with any entries added to APPS_DATA and GAMES_DATA in the Projects view.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'rudra-app-hub-portfolio',
    title: 'Rudra Kushwaha — App Hub & Developer Portfolio',
    category: 'Web App',
    description:
      'This multi-tab static web application combining a developer portfolio, Play Store-style app and game discovery structure, dedicated YouTube showcase, certification viewer, and interactive Three.js 3D hero background.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Vite'],
    imageUrl: VORK_BANNER_URL,
    demoUrl: '#/',
  },
];

/**
 * Dedicated YouTube Channel Videos & Shorts (@vo-rk).
 * Completely separate from the Projects tab.
 */
export const YOUTUBE_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'vork-video-1',
    title: 'App Building & Mobile AI Workflow Showcase',
    description:
      'Full video walkthrough from the @vo-rk YouTube channel documenting mobile-first app development and AI-assisted workflows.',
    type: 'video',
    youtubeUrl: 'https://youtu.be/etg-TyicPB4?si=aMuMf8pGok3fvCl8',
    videoId: 'etg-TyicPB4',
  },
  {
    id: 'vork-video-2',
    title: 'Android Game Dev & Playtest Breakdown',
    description:
      'Behind-the-scenes look at mobile game creation, design decisions, and testing directly on Android devices.',
    type: 'video',
    youtubeUrl: 'https://youtu.be/xei5YZRg0f0?si=OFDgCB01t23kjw94',
    videoId: 'xei5YZRg0f0',
  },
  {
    id: 'vork-video-3',
    title: 'Building Fast Tools from Dhanbad on Mobile',
    description:
      'Creator log covering practical mobile-first tooling, UI ideas, and shipping projects independently.',
    type: 'video',
    youtubeUrl: 'https://youtu.be/DEiYHKaTBRU?si=n8LAlTISrbi6ieM_',
    videoId: 'DEiYHKaTBRU',
  },
  {
    id: 'vork-short-1',
    title: 'Quick Mobile Dev Clip #1',
    description: 'Short-form mobile development clip shared on the @vo-rk channel.',
    type: 'short',
    youtubeUrl: 'https://youtube.com/shorts/Uc9r3yyETnw?si=myH6PZ0scjMuPbg1',
    videoId: 'Uc9r3yyETnw',
  },
  {
    id: 'vork-short-2',
    title: 'Game Design Preview Short',
    description: 'Vertical preview highlighting gameplay and mobile game design work.',
    type: 'short',
    youtubeUrl: 'https://youtube.com/shorts/GBL2YzGhBZc?si=H6_ffxqjdh3apj7k',
    videoId: 'GBL2YzGhBZc',
  },
  {
    id: 'vork-short-3',
    title: 'AI Workflow Prototype Short',
    description: 'Rapid mobile-first AI concept preview from @vo-rk.',
    type: 'short',
    youtubeUrl: 'https://youtube.com/shorts/xIvUM6BiUco?si=YWr4xD_cVz8DnSAU',
    videoId: 'xIvUM6BiUco',
  },
  {
    id: 'vork-short-4',
    title: 'Creator Release Update Short',
    description: 'Quick update showcasing app and game building progress.',
    type: 'short',
    youtubeUrl: 'https://youtube.com/shorts/W6NWa1O8E_Y?si=lJM6D3pNUtjFYoyo',
    videoId: 'W6NWa1O8E_Y',
  },
];

/**
 * Supplied official Google certification only — no invented credentials or IDs.
 */
export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'google-ai-powered-performance-ads',
    title: 'AI-Powered Performance Ads Certification',
    issuer: 'Google',
    recipient: 'Rudra Kushwaha',
    imageUrl: GOOGLE_CERT_URL,
    description:
      'Original certificate earned by Rudra Kushwaha in AI-Powered Performance Ads, issued by Google.',
  },
];
