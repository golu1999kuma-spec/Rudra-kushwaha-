export type CatalogType = 'app' | 'game';

export type AppCategory = 'Productivity' | 'Education' | 'AI' | 'Utilities';
export type GameCategory = 'Arcade' | 'Action' | 'Puzzle' | 'Racing';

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
  description: string;
  type: 'video' | 'short';
  technologies: string[];
  imageUrl?: string;
  youtubeUrl: string;
  videoId: string;
  liveDemoUrl?: string;
  sourceCodeUrl?: string;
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
  portraitUrl: string;
  bannerUrl: string;
  youtubeChannelUrl: string;
  skills: SkillGroup[];
}

export type RouteState =
  | { page: 'home' }
  | { page: 'apps' }
  | { page: 'app-detail'; slug: string }
  | { page: 'games' }
  | { page: 'game-detail'; slug: string }
  | { page: 'projects' }
  | { page: 'certifications' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'privacy' }
  | { page: 'not-found'; path: string };
