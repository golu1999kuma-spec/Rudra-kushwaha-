import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  Info,
  Share2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AppLogo, ScreenshotImageCard } from '@/src/components/AppArtwork';
import { buildHashPath, getShareableUrl } from '@/src/lib/router';
import { sanitizeExternalUrl, sanitizeFileName } from '@/src/lib/urlSafety';
import { CatalogItem, CatalogType } from '@/src/types/portfolio';

interface CatalogDetailPageProps {
  type: CatalogType;
  slug: string;
  items: CatalogItem[];
  onNavigate: (path: string) => void;
}

export const CatalogDetailPage: React.FC<CatalogDetailPageProps> = ({
  type,
  slug,
  items,
  onNavigate,
}) => {
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isGame = type === 'game';
  const basePath = isGame ? '/games' : '/apps';
  const item = items.find((entry) => entry.slug === slug);
  const related = items.filter((entry) => entry.slug !== slug).slice(0, 3);

  useEffect(() => {
    if (!lightboxUrl) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxUrl(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxUrl]);

  if (!item) {
    return (
      <div className="bg-[#06070D] min-h-[70vh] py-20 px-4">
        <div className="max-w-xl mx-auto studio-card rounded-2xl p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-white">
            {isGame ? 'Game' : 'App'} not found
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            No static listing exists for &ldquo;{slug}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => onNavigate(basePath)}
            className="mt-6 min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {isGame ? 'Games' : 'Apps'}</span>
          </button>
        </div>
      </div>
    );
  }

  const safeDownloadUrl = sanitizeExternalUrl(item.downloadUrl);
  const safeYoutubeUrl = sanitizeExternalUrl(item.youtubeUrl);

  const handleDownload = () => {
    if (!safeDownloadUrl) return;
    const link = document.createElement('a');
    link.href = safeDownloadUrl;
    link.setAttribute('download', `${sanitizeFileName(item.title)}.apk`);
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleShare = async () => {
    const shareUrl = getShareableUrl(`${basePath}/${item.slug}`);
    try {
      if (navigator.share) {
        await navigator.share({ title: item.title, text: item.tagline, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignored if canceled
    }
  };

  return (
    <div className="bg-[#06070D] min-h-[75vh] py-10 lg:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <a
          href={buildHashPath(basePath)}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(basePath);
          }}
          className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {isGame ? 'Games' : 'Apps'}</span>
        </a>

        {/* Primary Detail Header */}
        <section className="studio-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            <AppLogo
              title={item.title}
              type={type}
              iconUrl={item.iconUrl}
              accentColor={item.accentColor}
              size="lg"
            />
            <div className="flex-1 min-w-0">
              <h1 className="font-display text-3xl font-bold text-white tracking-tight">
                {item.title}
              </h1>
              <p className="mt-1.5 text-sm font-medium text-blue-400">
                Rudra Kushwaha (VORK) · {item.category}
              </p>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {item.tagline}
              </p>

              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-xs text-slate-400">Version</p>
                  <p className="mt-0.5 font-mono font-semibold text-white tabular-nums">
                    {item.version}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">File Size</p>
                  <p className="mt-0.5 font-mono font-semibold text-white tabular-nums">
                    {item.fileSize}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Release Date</p>
                  <p className="mt-0.5 font-medium text-white tabular-nums">
                    {item.releaseDate}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {safeDownloadUrl ? (
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download APK ({item.fileSize})</span>
                  </button>
                ) : (
                  <span className="text-sm text-slate-400">
                    Direct download URL not yet configured.
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleShare}
                  className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-blue-400" /> : <Share2 className="w-4 h-4" />}
                  <span>{copied ? 'Link Copied' : 'Share Link'}</span>
                </button>

                {safeYoutubeUrl && (
                  <a
                    href={safeYoutubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
                  >
                    <span>Watch Video</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Screenshots */}
        {item.screenshots.length > 0 && (
          <section>
            <h2 className="font-display text-xl font-bold text-white mb-4">
              Screenshots
            </h2>
            <div className="flex gap-4 overflow-x-auto gallery-scroll pb-2">
              {item.screenshots.map((shot, idx) => (
                <ScreenshotImageCard
                  key={`${shot}-${idx}`}
                  url={shot}
                  alt={`${item.title} screenshot ${idx + 1}`}
                  onClick={() => setLightboxUrl(shot)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Description & What's New */}
        <section className="studio-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              About this {isGame ? 'game' : 'app'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line">
              {item.description}
            </p>
          </div>
          {item.whatsNew && (
            <div className="pt-5 border-t border-white/10">
              <h3 className="font-display text-sm font-semibold text-white">
                Release Notes (v{item.version})
              </h3>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                {item.whatsNew}
              </p>
            </div>
          )}
        </section>

        {/* Transparent Static-Site Feedback Notice */}
        <section className="rounded-2xl p-5 bg-[#0C101C] border border-white/10 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div className="text-sm text-slate-400 leading-relaxed">
            <p className="font-medium text-slate-200">Ratings &amp; Reviews Note</p>
            <p className="mt-1">
              This website is hosted purely as a static frontend with no backend database. Permanent cross-visitor reviews, star ratings, and live download counters are not stored here.
            </p>
          </div>
        </section>

        {/* Related Releases */}
        {related.length > 0 && (
          <section>
            <h2 className="font-display text-xl font-bold text-white mb-4">
              Related {isGame ? 'Games' : 'Apps'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((rel) => (
                <a
                  key={rel.slug}
                  href={buildHashPath(`${basePath}/${rel.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`${basePath}/${rel.slug}`);
                  }}
                  className="studio-card studio-card-hover rounded-xl p-4 flex items-center gap-3.5"
                >
                  <AppLogo
                    title={rel.title}
                    type={type}
                    iconUrl={rel.iconUrl}
                    accentColor={rel.accentColor}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-semibold text-white truncate">
                      {rel.title}
                    </p>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {rel.category} · v{rel.version}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxUrl && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxUrl(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxUrl(null)}
              aria-label="Close screenshot preview"
              className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full bg-white text-slate-900 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxUrl}
              alt="Full screen app screenshot"
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-full rounded-xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
