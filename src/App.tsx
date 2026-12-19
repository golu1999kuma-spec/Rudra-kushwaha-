import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Footer } from '@/src/components/Footer';
import { CertificateLightbox, VideoModal } from '@/src/components/MediaModals';
import { Navbar } from '@/src/components/Navbar';
import { APPS_DATA, GAMES_DATA } from '@/src/data/siteData';
import { navigateTo, parseHashRoute } from '@/src/lib/router';
import { AboutPage } from '@/src/pages/AboutPage';
import { CatalogDetailPage } from '@/src/pages/CatalogDetailPage';
import { CatalogPage } from '@/src/pages/CatalogPage';
import { CertificationsPage } from '@/src/pages/CertificationsPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { HomePage } from '@/src/pages/HomePage';
import { NotFoundPage } from '@/src/pages/NotFoundPage';
import { PrivacyPage } from '@/src/pages/PrivacyPage';
import { ProjectsPage } from '@/src/pages/ProjectsPage';
import { YouTubePage } from '@/src/pages/YouTubePage';
import { CertificationItem, RouteState, YouTubeVideoItem } from '@/src/types/portfolio';

const PAGE_TITLES: Record<RouteState['page'], string> = {
  home: 'Rudra Kushwaha — App Hub & Developer Portfolio',
  apps: 'Apps — Rudra Kushwaha',
  'app-detail': 'App Details — Rudra Kushwaha',
  games: 'Games — Rudra Kushwaha',
  'game-detail': 'Game Details — Rudra Kushwaha',
  projects: 'Projects — Rudra Kushwaha',
  youtube: 'YouTube (@vo-rk) — Rudra Kushwaha',
  certifications: 'Certifications — Rudra Kushwaha',
  about: 'About — Rudra Kushwaha (VORK)',
  contact: 'Contact — Rudra Kushwaha',
  privacy: 'Privacy Policy — Rudra Kushwaha',
  'not-found': 'Page Not Found — Rudra Kushwaha',
};

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoItem | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    let title = PAGE_TITLES[route.page];
    if (route.page === 'app-detail') {
      const app = APPS_DATA.find((a) => a.slug === route.slug);
      if (app) title = `${app.title} — Apps · Rudra Kushwaha`;
    } else if (route.page === 'game-detail') {
      const game = GAMES_DATA.find((g) => g.slug === route.slug);
      if (game) title = `${game.title} — Games · Rudra Kushwaha`;
    }
    document.title = title;

    const canonicalHref = `${window.location.origin}${window.location.pathname}${window.location.hash || '#/'}`;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;
  }, [route]);

  const handleNavigate = (path: string) => {
    navigateTo(path);
  };

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onViewCertificate={setActiveCert}
            onPlayVideo={setActiveVideo}
          />
        );
      case 'apps':
        return (
          <CatalogPage type="app" items={APPS_DATA} onNavigate={handleNavigate} />
        );
      case 'app-detail':
        return (
          <CatalogDetailPage
            type="app"
            slug={route.slug}
            items={APPS_DATA}
            onNavigate={handleNavigate}
          />
        );
      case 'games':
        return (
          <CatalogPage type="game" items={GAMES_DATA} onNavigate={handleNavigate} />
        );
      case 'game-detail':
        return (
          <CatalogDetailPage
            type="game"
            slug={route.slug}
            items={GAMES_DATA}
            onNavigate={handleNavigate}
          />
        );
      case 'projects':
        return <ProjectsPage onNavigate={handleNavigate} />;
      case 'youtube':
        return <YouTubePage onPlayVideo={setActiveVideo} />;
      case 'certifications':
        return <CertificationsPage onViewCertificate={setActiveCert} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <PrivacyPage onNavigate={handleNavigate} />;
      case 'not-found':
      default:
        return (
          <NotFoundPage
            path={route.page === 'not-found' ? route.path : '/'}
            onNavigate={handleNavigate}
          />
        );
    }
  };

  const routeKey =
    route.page === 'app-detail' || route.page === 'game-detail'
      ? `${route.page}-${route.slug}`
      : route.page === 'not-found'
      ? `404-${route.path}`
      : route.page;

  return (
    <div className="min-h-screen flex flex-col bg-[#06070D] text-slate-100">
      <Navbar route={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />

      <CertificateLightbox
        certificate={activeCert}
        onClose={() => setActiveCert(null)}
      />
      <VideoModal
        project={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}
