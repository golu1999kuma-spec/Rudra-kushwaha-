import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { AppCatalogSection } from '@/src/components/AppCatalogSection';
import { AppDetailModal } from '@/src/components/AppDetailModal';
import { Footer } from '@/src/components/Footer';
import { HeroAboutSection } from '@/src/components/HeroAboutSection';
import { Navbar } from '@/src/components/Navbar';
import { YouTubeShowcaseSection } from '@/src/components/YouTubeShowcaseSection';
import {
  DEFAULT_DEVELOPER_PROFILE,
  DEFAULT_YOUTUBE_ITEMS,
} from '@/src/data/defaultContent';
import {
  subscribeToApps,
  subscribeToDeveloperProfile,
  subscribeToYouTubeItems,
} from '@/src/lib/firebaseService';
import { AppItem, DeveloperProfile, YouTubeItem } from '@/src/types/portfolio';

export default function App() {
  const [profile, setProfile] = useState<DeveloperProfile>(DEFAULT_DEVELOPER_PROFILE);
  const [apps, setApps] = useState<AppItem[]>([]);
  const [loadingApps, setLoadingApps] = useState(true);
  const [youtubeItems, setYoutubeItems] = useState<YouTubeItem[]>(DEFAULT_YOUTUBE_ITEMS);
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);

  useEffect(() => {
    const unsubProfile = subscribeToDeveloperProfile((nextProfile) => {
      setProfile(nextProfile);
    });

    const unsubApps = subscribeToApps((nextApps) => {
      setApps(nextApps);
      setLoadingApps(false);
    });

    const unsubYouTube = subscribeToYouTubeItems((nextItems) => {
      setYoutubeItems(nextItems);
    });

    return () => {
      unsubProfile();
      unsubApps();
      unsubYouTube();
    };
  }, []);

  // Dynamically sync live Firebase apps into Schema.org JSON-LD for search engines
  useEffect(() => {
    const scriptId = 'live-apps-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (apps.length === 0) {
      if (scriptEl) scriptEl.remove();
      return;
    }

    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const itemList = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Rudra Kushwaha Android Apps, Games & Tools',
      numberOfItems: apps.length,
      itemListElement: apps.map((app, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: app.title,
          operatingSystem: 'Android',
          applicationCategory:
            app.category === 'Games'
              ? 'GameApplication'
              : app.category === 'Tools'
              ? 'UtilitiesApplication'
              : 'MobileApplication',
          softwareVersion: app.version,
          fileSize: app.fileSize,
          description: app.shortTagline || app.description,
          author: {
            '@type': 'Person',
            name: profile.name,
          },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
          },
          ...(app.ratingCount > 0
            ? {
                aggregateRating: {
                  '@type': 'AggregateRating',
                  ratingValue: app.ratingAvg.toFixed(1),
                  ratingCount: app.ratingCount,
                },
              }
            : {}),
        },
      })),
    };

    scriptEl.textContent = JSON.stringify(itemList);
  }, [apps, profile.name]);

  const selectedApp = useMemo(
    () => apps.find((a) => a.id === selectedAppId) ?? null,
    [apps, selectedAppId]
  );

  const totalDownloads = useMemo(
    () => apps.reduce((sum, item) => sum + (item.downloads || 0), 0),
    [apps]
  );

  const handleScrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      <Navbar onExploreApps={handleScrollToCatalog} />

      <main className="flex-1">
        <HeroAboutSection
          profile={profile}
          totalApps={apps.length}
          totalDownloads={totalDownloads}
          onExploreApps={handleScrollToCatalog}
        />

        <AppCatalogSection
          apps={apps}
          loading={loadingApps}
          onSelectApp={(app) => setSelectedAppId(app.id)}
        />

        <YouTubeShowcaseSection
          channelUrl={profile.youtubeChannelUrl}
          items={youtubeItems}
        />
      </main>

      <Footer profile={profile} />

      <AnimatePresence>
        {selectedApp && (
          <AppDetailModal
            key={selectedApp.id}
            app={selectedApp}
            onClose={() => setSelectedAppId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
