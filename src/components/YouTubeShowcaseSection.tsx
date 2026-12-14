import React, { useEffect, useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Tilt3DCard } from '@/src/components/Tilt3DCard';
import { getYouTubeEmbedUrl, getYouTubeThumbnailUrl } from '@/src/lib/youtube';
import { YouTubeItem } from '@/src/types/portfolio';

interface YouTubeShowcaseSectionProps {
  channelUrl: string;
  items: YouTubeItem[];
}

interface YouTubeCardProps {
  item: YouTubeItem;
  onPlay: (item: YouTubeItem) => void;
}

const YouTubeThumbnailCard: React.FC<YouTubeCardProps> = ({ item, onPlay }) => {
  const [thumbError, setThumbError] = useState(false);
  const isShort = item.type === 'short';

  return (
    <Tilt3DCard maxTilt={4} className="rounded-2xl">
      <article className="bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-md rounded-2xl overflow-hidden flex flex-col justify-between transition-all">
        <button
          type="button"
          onClick={() => onPlay(item)}
          className={`group relative w-full ${
            isShort ? 'aspect-[9/14]' : 'aspect-video'
          } bg-slate-900 overflow-hidden cursor-pointer block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01875F]`}
          aria-label={`Play ${item.title}`}
        >
          {!thumbError ? (
            <img
              src={getYouTubeThumbnailUrl(item.videoId)}
              alt={item.title}
              referrerPolicy="no-referrer"
              onError={() => setThumbError(true)}
              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-200"
            />
          ) : (
            <div className="w-full h-full bg-slate-800 flex flex-col items-center justify-center p-4 text-center text-white">
              <span className="font-display text-sm font-semibold">{item.title}</span>
              <span className="mt-1 text-xs text-slate-300">
                {isShort ? 'YouTube Short' : 'YouTube Video'}
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex items-end justify-between p-4">
            <span className="text-xs font-medium text-white">
              {isShort ? 'Short' : 'Video'}
            </span>
            <span className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Play className="w-4 h-4 fill-slate-900 ml-0.5" />
            </span>
          </div>
        </button>

        <div className="p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-sm font-semibold text-slate-900 truncate">
              {item.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {isShort ? 'YouTube Short' : 'Full Video'} · @vo-rk
            </p>
          </div>

          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${item.title} on YouTube`}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </article>
    </Tilt3DCard>
  );
};

export const YouTubeShowcaseSection: React.FC<YouTubeShowcaseSectionProps> = ({
  channelUrl,
  items,
}) => {
  const [activeItem, setActiveItem] = useState<YouTubeItem | null>(null);

  const videos = items.filter((i) => i.type === 'video');
  const shorts = items.filter((i) => i.type === 'short');

  useEffect(() => {
    if (!activeItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeItem]);

  return (
    <section id="youtube" className="py-12 lg:py-16 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200/80">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              YouTube Showcase
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              App demos, Android game devlogs, and quick Shorts from Rudra Kushwaha (@vo-rk).
            </p>
          </div>

          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-4 h-4 text-red-600 fill-red-600" />
            <span>Visit Channel @vo-rk</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
          </a>
        </div>

        {/* Videos Grid */}
        {videos.length > 0 && (
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Videos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {videos.map((video) => (
                <YouTubeThumbnailCard
                  key={video.id}
                  item={video}
                  onPlay={setActiveItem}
                />
              ))}
            </div>
          </div>
        )}

        {/* Shorts Grid */}
        {shorts.length > 0 && (
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Shorts
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {shorts.map((shortItem) => (
                <YouTubeThumbnailCard
                  key={shortItem.id}
                  item={shortItem}
                  onPlay={setActiveItem}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Embedded YouTube Player Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full ${
                activeItem.type === 'short' ? 'max-w-sm' : 'max-w-4xl'
              } bg-white rounded-2xl overflow-hidden shadow-2xl`}
            >
              <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3">
                <p className="font-display text-sm font-semibold text-slate-900 truncate">
                  {activeItem.title}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#01875F] hover:underline whitespace-nowrap"
                  >
                    Open on YouTube
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    aria-label="Close video player"
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                className={`w-full bg-black ${
                  activeItem.type === 'short' ? 'aspect-[9/16]' : 'aspect-video'
                }`}
              >
                <iframe
                  src={getYouTubeEmbedUrl(activeItem.videoId, true)}
                  title={activeItem.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
