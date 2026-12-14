export type AppCategory = 'Games' | 'Apps' | 'Tools';

export interface AppReview {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: number;
}

export interface AppItem {
  id: string;
  title: string;
  shortTagline: string;
  category: AppCategory;
  version: string;
  fileSize: string;
  description: string;
  whatsNew?: string;
  logoUrl: string;
  screenshots: string[];
  apkUrl: string;
  youtubeUrl?: string;
  downloads: number;
  ratingAvg: number;
  ratingCount: number;
  ratingSum: number;
  createdAt: number;
  updatedAt: number;
  accentColor?: string;
  sourceBackend?: 'firestore' | 'rtdb';
}

export interface YouTubeItem {
  id: string;
  title: string;
  url: string;
  videoId: string;
  type: 'video' | 'short';
  order: number;
}

export interface DeveloperProfile {
  name: string;
  age: number;
  schoolClass: string;
  location: string;
  headline: string;
  bio: string;
  entrepreneurialNote: string;
  photo1Url: string;
  photo2Url: string;
  youtubeChannelUrl: string;
}
