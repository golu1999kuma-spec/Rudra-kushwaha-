import { RouteState } from '@/src/types/portfolio';

export function parseHashRoute(rawHash: string): RouteState {
  const cleaned = rawHash.replace(/^#/, '').split('?')[0].trim();
  const normalized = cleaned === '' || cleaned === '/' ? '/' : cleaned.replace(/\/+$/, '');

  if (normalized === '/') return { page: 'home' };
  if (normalized === '/apps') return { page: 'apps' };
  if (normalized.startsWith('/apps/')) {
    const slug = decodeURIComponent(normalized.slice('/apps/'.length));
    if (slug && !slug.includes('/')) return { page: 'app-detail', slug };
  }
  if (normalized === '/games') return { page: 'games' };
  if (normalized.startsWith('/games/')) {
    const slug = decodeURIComponent(normalized.slice('/games/'.length));
    if (slug && !slug.includes('/')) return { page: 'game-detail', slug };
  }
  if (normalized === '/projects') return { page: 'projects' };
  if (normalized === '/youtube') return { page: 'youtube' };
  if (normalized === '/certifications') return { page: 'certifications' };
  if (normalized === '/about') return { page: 'about' };
  if (normalized === '/contact') return { page: 'contact' };
  if (normalized === '/privacy') return { page: 'privacy' };

  return { page: 'not-found', path: normalized };
}

export function buildHashPath(path: string): string {
  if (!path || path === '/') return '#/';
  return path.startsWith('#') ? path : `#${path.startsWith('/') ? path : `/${path}`}`;
}

export function navigateTo(path: string): void {
  const nextHash = buildHashPath(path);
  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function getShareableUrl(path: string): string {
  if (typeof window === 'undefined') return buildHashPath(path);
  return `${window.location.origin}${window.location.pathname}${buildHashPath(path)}`;
}
