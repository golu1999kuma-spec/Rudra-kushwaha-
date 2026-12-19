import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Download,
  Gamepad2,
  Search,
  Share2,
  Smartphone,
  X,
} from 'lucide-react';
import { AppLogo } from '@/src/components/AppArtwork';
import { Tilt3DCard } from '@/src/components/Tilt3DCard';
import { buildHashPath, getShareableUrl } from '@/src/lib/router';
import { sanitizeExternalUrl, sanitizeFileName } from '@/src/lib/urlSafety';
import { CatalogItem, CatalogType } from '@/src/types/portfolio';

interface CatalogPageProps {
  type: CatalogType;
  items: CatalogItem[];
  onNavigate: (path: string) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  type,
  items,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const isGame = type === 'game';
  const basePath = isGame ? '/games' : '/apps';

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category))).sort();
    return ['All', ...unique];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [items, query, activeCategory]);

  const handleShare = async (item: CatalogItem) => {
    const url = getShareableUrl(`${basePath}/${item.slug}`);
    try {
      if (navigator.share) {
        await navigator.share({ title: item.title, text: item.tagline, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopiedSlug(item.slug);
      window.setTimeout(() => setCopiedSlug(null), 2200);
    } catch {
      // User dismissed share sheet
    }
  };

  const handleDirectDownload = (item: CatalogItem) => {
    const safeUrl = sanitizeExternalUrl(item.downloadUrl);
    if (!safeUrl) return;
    const link = document.createElement('a');
    link.href = safeUrl;
    link.setAttribute('download', `${sanitizeFileName(item.title)}.apk`);
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="bg-[#06070D] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Search/Filter Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-sm font-medium text-blue-400">
              {isGame ? 'Games Discovery' : 'App Discovery'}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {isGame ? 'Games' : 'Apps'}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
              {isGame
                ? 'Explore Android game releases, version details, screenshots, and direct static download links.'
                : 'Browse Android applications built with a mobile-first mindset, complete with individual shareable detail pages.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-72">
              <Search
                className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isGame ? 'Search games...' : 'Search apps...'}
                aria-label={isGame ? 'Search games' : 'Search apps'}
                className="w-full min-h-[44px] pl-10 pr-9 py-2 text-sm bg-[#0C101C] border border-white/15 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {categories.length > 1 && (
              <div
                role="tablist"
                aria-label={`Filter ${isGame ? 'games' : 'apps'} by category`}
                className="inline-flex items-center gap-1 p-1 bg-[#0C101C] border border-white/10 rounded-xl overflow-x-auto"
              >
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={`min-h-[36px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Empty State (Zero fabricated items) */}
        {items.length === 0 ? (
          <div className="mt-12 studio-card rounded-2xl p-10 sm:p-14 text-center">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 flex items-center justify-center text-blue-300">
              {isGame ? (
                <Gamepad2 className="w-8 h-8" />
              ) : (
                <Smartphone className="w-8 h-8" />
              )}
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold text-white">
              No {isGame ? 'games' : 'apps'} published yet
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-lg mx-auto leading-relaxed">
              This site runs 100% statically from local data files with zero fake listings or fabricated download counters. Once verified {isGame ? 'game APKs' : 'app APKs'} are added to the catalog data file, they will appear here with dedicated detail pages and direct downloads.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/projects')}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors cursor-pointer"
              >
                <span>Watch YouTube Showcases</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors cursor-pointer"
              >
                <span>Back to Home</span>
              </button>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-10 studio-card rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No matching {isGame ? 'games' : 'apps'} found
            </p>
            <p className="mt-1.5 text-sm text-slate-400">
              Try a different search term or reset the category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('All');
              }}
              className="mt-5 min-h-[44px] px-5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => {
              const safeDownload = sanitizeExternalUrl(item.downloadUrl);
              return (
                <Tilt3DCard key={item.slug} maxTilt={3.5} className="rounded-2xl">
                  <article className="studio-card studio-card-hover rounded-2xl p-5 h-full flex flex-col justify-between">
                    <div>
                      <a
                        href={buildHashPath(`${basePath}/${item.slug}`)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`${basePath}/${item.slug}`);
                        }}
                        className="flex items-start gap-4 group"
                      >
                        <AppLogo
                          title={item.title}
                          type={type}
                          iconUrl={item.iconUrl}
                          accentColor={item.accentColor}
                          size="md"
                        />
                        <div className="min-w-0 flex-1">
                          <h2 className="font-display text-lg font-semibold text-white truncate group-hover:text-blue-300 transition-colors">
                            {item.title}
                          </h2>
                          <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
                            {item.category} · v{item.version} · {item.fileSize}
                          </p>
                        </div>
                      </a>
                      <p className="mt-4 text-sm text-slate-300 line-clamp-2 leading-relaxed">
                        {item.tagline || item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <a
                          href={buildHashPath(`${basePath}/${item.slug}`)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`${basePath}/${item.slug}`);
                          }}
                          className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        {safeDownload && (
                          <button
                            type="button"
                            onClick={() => handleDirectDownload(item)}
                            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 text-xs font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>APK</span>
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleShare(item)}
                        aria-label={`Share ${item.title}`}
                        className="min-h-[40px] px-2.5 inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>{copiedSlug === item.slug ? 'Copied' : 'Share'}</span>
                      </button>
                    </div>
                  </article>
                </Tilt3DCard>
              );
            })}
          </div>
        )}

        {/* Static Architecture Notice */}
        <p className="mt-8 text-xs text-slate-500 text-center">
          Static site notice: no database or backend server is used. Visitor ratings and synchronized cross-user reviews are intentionally omitted rather than simulated.
        </p>
      </div>
    </div>
  );
};
