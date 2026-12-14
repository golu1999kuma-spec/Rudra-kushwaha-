import { PHOTO_1_URL, PHOTO_2_URL } from '@/src/lib/remoteConfig';
import { DeveloperProfile, YouTubeItem } from '@/src/types/portfolio';

export const DEFAULT_DEVELOPER_PROFILE: DeveloperProfile = {
  name: 'Rudra Kushwaha',
  age: 15,
  schoolClass: 'Class 7',
  location: 'Dhanbad, Jharkhand, India',
  headline: 'Mobile-First AI Developer, App & Game Creator',
  bio:
    'I am Rudra Kushwaha — a 15-year-old Class 7 student from Dhanbad, Jharkhand, India, building Android apps, indie games, and AI-powered mobile tools right from smartphone-first workflows. Driven by an entrepreneurial mindset, I turn everyday student ideas into fast, lightweight software anyone can install in seconds.',
  entrepreneurialNote:
    'No login walls, no bloated trackers — every release published here connects directly to its GitHub Release APK, with real ratings and honest feedback from players and users.',
  photo1Url: PHOTO_1_URL,
  photo2Url: PHOTO_2_URL,
  youtubeChannelUrl: 'https://youtube.com/@vo-rk?si=1gLDXgLGkP6t5S8E',
};

export const DEFAULT_YOUTUBE_ITEMS: YouTubeItem[] = [
  {
    id: 'yt-video-1',
    title: 'App Building & Mobile AI Workflow Showcase',
    url: 'https://youtu.be/etg-TyicPB4?si=aMuMf8pGok3fvCl8',
    videoId: 'etg-TyicPB4',
    type: 'video',
    order: 1,
  },
  {
    id: 'yt-video-2',
    title: 'Android Game Dev & Playtest Breakdown',
    url: 'https://youtu.be/xei5YZRg0f0?si=OFDgCB01t23kjw94',
    videoId: 'xei5YZRg0f0',
    type: 'video',
    order: 2,
  },
  {
    id: 'yt-video-3',
    title: 'Shipping Fast Tools from Dhanbad on Mobile',
    url: 'https://youtu.be/DEiYHKaTBRU?si=n8LAlTISrbi6ieM_',
    videoId: 'DEiYHKaTBRU',
    type: 'video',
    order: 3,
  },
  {
    id: 'yt-short-1',
    title: 'Quick Mobile Dev Tip #1',
    url: 'https://youtube.com/shorts/Uc9r3yyETnw?si=myH6PZ0scjMuPbg1',
    videoId: 'Uc9r3yyETnw',
    type: 'short',
    order: 4,
  },
  {
    id: 'yt-short-2',
    title: 'Game Physics Preview Short',
    url: 'https://youtube.com/shorts/GBL2YzGhBZc?si=H6_ffxqjdh3apj7k',
    videoId: 'GBL2YzGhBZc',
    type: 'short',
    order: 5,
  },
  {
    id: 'yt-short-3',
    title: 'AI UI Prototype in Seconds',
    url: 'https://youtube.com/shorts/xIvUM6BiUco?si=YWr4xD_cVz8DnSAU',
    videoId: 'xIvUM6BiUco',
    type: 'short',
    order: 6,
  },
  {
    id: 'yt-short-4',
    title: 'APK Release Behind the Scenes',
    url: 'https://youtube.com/shorts/W6NWa1O8E_Y?si=lJM6D3pNUtjFYoyo',
    videoId: 'W6NWa1O8E_Y',
    type: 'short',
    order: 7,
  },
];
