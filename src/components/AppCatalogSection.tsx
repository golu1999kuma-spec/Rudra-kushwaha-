import React, { useMemo, useState } from 'react';
import { PackageOpen, Search, Star, X } from 'lucide-react';
import { AppLogo } from '@/src/components/AppArtwork';
import { Tilt3DCard } from '@/src/components/Tilt3DCard';
import { AppCategory, AppItem } from '@/src/types/portfolio';

interface AppCatalogSectionProps {
  apps: AppItem[];
  loading: boolean;
  onSelectApp: (app: AppItem) => void;
}

const CATEGORIES: Array<'All' | AppCategory> = ['All', 'Games', 'Apps', 'Tools'];

function formatDownloads(count: number): string {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 10000) return `${Math.round(count / 1000)}K+`;
  return count.toLocaleString();
}

export const AppCatalogSection: React.FC<AppCatalogSectionProps> = ({
  apps,
  loading,
  onSelectApp,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | AppCategory>('All');

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return apps.filter((app) => {
      const matchesCategory =
        selectedCategory === 'All' || app.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        app.title.toLowerCase().includes(q) ||
        app.shortTagline.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q) ||
        app.category.toLowerCase().includes(q)
      );
    });
  }, [apps, searchQuery, selectedCategory]);

  return (
    <section id="catalog" className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search & Category Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200/80">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Apps &amp; Games Store
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              Click any release for ImgBB screenshots, visitor ratings, comments, and direct GitHub APK download.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apps, games, tools..."
                aria-label="Search apps, games, and tools"
                className="w-full min-h-[44px] pl-10 pr-9 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#01875F] focus:ring-2 focus:ring-[#01875F]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Segmented Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter releases by category"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/70 rounded-xl"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[36px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-white border border-slate-200 rounded-2xl p-4 h-36 animate-pulse"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-16 h-16 rounded-2xl bg-slate-200 shrink-0" />
                  <div className="flex-1 space-y-2.5 pt-1">
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                    <div className="h-3 bg-slate-100 rounded w-full" />
                    <div className="h-3 bg-slate-100 rounded w-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : apps.length === 0 ? (
          /* Clean Empty State when Firebase has 0 published apps */
          <div className="mt-10 bg-white border border-slate-200/90 rounded-2xl p-10 sm:p-14 text-center">
            <div className="mx-auto relative w-20 h-20 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl bg-slate-100 border border-slate-200 animate-float-3d"
              />
              <div className="relative w-14 h-14 rounded-2xl bg-[#01875F]/10 border border-[#01875F]/20 flex items-center justify-center text-[#01875F]">
                <PackageOpen className="w-7 h-7" />
              </div>
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
              No apps or games published yet
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
              Live Android apps, games, and tools published to Firebase by Rudra Kushwaha will appear here automatically.
            </p>
          </div>
        ) : filteredApps.length === 0 ? (
          /* Search / Filter Empty State */
          <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-slate-900">
              No matching apps or games found
            </p>
            <p className="mt-1.5 text-sm text-slate-600">
              Try a different keyword or switch back to the All category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-5 min-h-[44px] px-5 py-2 text-sm font-medium text-white bg-[#01875F] hover:bg-[#01704F] rounded-xl transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Live Play Store Catalog Grid with 3D Perspective Tilt */
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredApps.map((app) => (
              <Tilt3DCard key={app.id} maxTilt={5} className="rounded-2xl">
                <button
                  type="button"
                  onClick={() => onSelectApp(app)}
                  className="w-full h-full group text-left bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-lg active:scale-[0.985] rounded-2xl p-4 transition-all duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01875F]"
                >
                  <div className="flex items-start gap-3.5">
                    <AppLogo
                      title={app.title}
                      category={app.category}
                      logoUrl={app.logoUrl}
                      accentColor={app.accentColor}
                      size="md"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-base font-semibold text-slate-900 truncate group-hover:text-[#01875F] transition-colors">
                        {app.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {app.shortTagline || app.description}
                      </p>
                    </div>
                  </div>

                  {/* Clean Unboxed Metadata Row (Zero-Pill Discipline) */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5 min-w-0 truncate tabular-nums">
                      <span className="font-medium text-slate-700">{app.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-0.5 font-medium text-slate-800">
                        <span>
                          {app.ratingCount > 0 ? app.ratingAvg.toFixed(1) : '0.0'}
                        </span>
                        <Star
                          className="w-3 h-3 text-amber-500 fill-amber-500"
                          aria-hidden="true"
                        />
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">
                        {formatDownloads(app.downloads)} downloads
                      </span>
                    </div>

                    <span className="text-xs font-medium text-[#01875F] shrink-0 group-hover:underline">
                      Details
                    </span>
                  </div>
                </button>
              </Tilt3DCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
