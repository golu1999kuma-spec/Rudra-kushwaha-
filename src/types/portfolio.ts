export type CatalogType = 'app' | 'game';

export interface CatalogItem {
  slug: string;
  type: CatalogType;
  title: string;
  tagline: string;
  category: string;
  version: string;
  fileSize: string;
  releaseDate: string;
  description: string;
  whatsNew?: string;
  iconUrl: string;
  screenshots: string[];
  downloadUrl: string;
  youtubeUrl?: string;
  technologies?: string[];
  featured?: boolean;
  accentColor?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Android App' | 'Mobile Game' | 'Web App' | 'Software';
  description: string;
  technologies: string[];
  imageUrl?: string;
  demoUrl?: string;
  downloadUrl?: string;
  sourceCodeUrl?: string;
}

export interface YouTubeVideoItem {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'short';
  youtubeUrl: string;
  videoId: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  recipient: string;
  imageUrl: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface RealPhotoAsset {
  src: string;
  alt: string;
  caption: string;
  subcaption: string;
}

export interface DeveloperProfile {
  name: string;
  brandName: string;
  handle: string;
  age: number;
  schoolClass: string;
  location: string;
  headline: string;
  shortIntro: string;
  bio: string;
  philosophy: string;
  interests: string[];
  /** Circular masked-character portrait used for logo, navbar avatar, favicon & branding */
  portraitUrl: string;
  /** Original real photographs of Rudra Kushwaha (never replaced or deleted) */
  realPhotos: RealPhotoAsset[];
  /** VORK futuristic cover banner ONLY (never used as logo) */
  bannerUrl: string;
  youtubeChannelUrl: string;
  youtubeChannelDescription: string;
  googleBusinessProfileUrl: string;
  skills: SkillGroup[];
}

export type RouteState =
  | { page: 'home' }
  | { page: 'apps' }
  | { page: 'app-detail'; slug: string }
  | { page: 'games' }
  | { page: 'game-detail'; slug: string }
  | { page: 'projects' }
  | { page: 'youtube' }
  | { page: 'certifications' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'privacy' }
  | { page: 'not-found'; path: string };
