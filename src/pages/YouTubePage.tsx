import React, { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { DeveloperAvatar } from '@/src/components/DeveloperAvatar';
import { Tilt3DCard } from '@/src/components/Tilt3DCard';
import { DEVELOPER_PROFILE, YOUTUBE_VIDEOS } from '@/src/data/siteData';
import { sanitizeExternalUrl } from '@/src/lib/urlSafety';
import { getYouTubeThumbnailUrl } from '@/src/lib/youtube';
import { YouTubeVideoItem } from '@/src/types/portfolio';

interface YouTubePageProps {
  onPlayVideo: (video: YouTubeVideoItem) => void;
}

export const YouTubePage: React.FC<YouTubePageProps> = ({ onPlayVideo }) => {
  const [filter, setFilter] = useState<'all' | 'video' | 'short'>('all');
  const [bannerError, setBannerError] = useState(false);

  const videos = YOUTUBE_VIDEOS.filter((v) => v.type === 'video');
  const shorts = YOUTUBE_VIDEOS.filter((v) => v.type === 'short');

  const showVideos = filter === 'all' || filter === 'video';
  const showShorts = filter === 'all' || filter === 'short';

  return (
    <div className="bg-[#06070D] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Channel Banner & Identity Card */}
        <section className="studio-card rounded-2xl overflow-hidden">
          {!bannerError && (
            <div className="w-full bg-[#06070D] border-b border-white/10">
              <img
                src={DEVELOPER_PROFILE.bannerUrl}
                alt="VORK YouTube channel banner"
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="w-full h-auto block object-contain"
              />
            </div>
          )}

          <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <DeveloperAvatar size="lg" alt="Rudra Kushwaha YouTube avatar" />
              <div>
                <p className="text-sm font-medium text-red-400">
                  Official YouTube Channel
                </p>
                <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {DEVELOPER_PROFILE.name} ({DEVELOPER_PROFILE.handle})
                </h1>
                <p className="mt-2 text-sm text-slate-400 max-w-2xl leading-relaxed">
                  {DEVELOPER_PROFILE.youtubeChannelDescription}
                </p>
              </div>
            </div>

            <a
              href={DEVELOPER_PROFILE.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Visit YouTube Channel</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <p className="text-sm text-slate-400 tabular-nums">
            {videos.length} Videos · {shorts.length} Shorts
          </p>
          <div
            role="tablist"
            aria-label="Filter YouTube content"
            className="inline-flex items-center gap-1 p-1 bg-[#0C101C] border border-white/10 rounded-xl"
          >
            {(
              [
                ['all', 'All'],
                ['video', 'Videos'],
                ['short', 'Shorts'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                role="tab"
                aria-selected={filter === val}
                onClick={() => setFilter(val)}
                className={`min-h-[36px] px-4 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  filter === val
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Full Videos Section */}
        {showVideos && (
          <section>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-5">
              Videos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {videos.map((video) => {
                const safeYt = sanitizeExternalUrl(video.youtubeUrl);
                return (
                  <Tilt3DCard key={video.id} maxTilt={3.5} className="rounded-2xl">
                    <article className="studio-card studio-card-hover rounded-2xl overflow-hidden h-full flex flex-col">
                      <button
                        type="button"
                        onClick={() => onPlayVideo(video)}
                        className="group relative aspect-video w-full bg-slate-950 overflow-hidden cursor-pointer block"
                        aria-label={`Play ${video.title}`}
                      >
                        <img
                          src={getYouTubeThumbnailUrl(video.videoId)}
                          alt={video.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#06070D]/90 via-black/20 to-transparent flex items-end justify-between p-4">
                          <span className="text-xs font-medium text-slate-200">
                            Video
                          </span>
                          <span className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:bg-red-500 transition-colors">
                            <Play className="w-4 h-4 fill-white ml-0.5" />
                          </span>
                        </div>
                      </button>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-display text-base font-semibold text-white leading-snug">
                            {video.title}
                          </h3>
                          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                            {video.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onPlayVideo(video)}
                            className="text-xs font-semibold text-blue-400 hover:text-blue-300 cursor-pointer"
                          >
                            Play Embed
                          </button>
                          {safeYt && (
                            <a
                              href={safeYt}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
                            >
                              <span>Watch on YouTube</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </Tilt3DCard>
                );
              })}
            </div>
          </section>
        )}

        {/* Shorts Section */}
        {showShorts && (
          <section>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-5">
              Shorts
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {shorts.map((shortItem) => {
                const safeYt = sanitizeExternalUrl(shortItem.youtubeUrl);
                return (
                  <Tilt3DCard key={shortItem.id} maxTilt={3.5} className="rounded-2xl">
                    <article className="studio-card studio-card-hover rounded-2xl overflow-hidden h-full flex flex-col">
                      <button
                        type="button"
                        onClick={() => onPlayVideo(shortItem)}
                        className="group relative aspect-[9/14] w-full bg-slate-950 overflow-hidden cursor-pointer block"
                        aria-label={`Play ${shortItem.title}`}
                      >
                        <img
                          src={getYouTubeThumbnailUrl(shortItem.videoId)}
                          alt={shortItem.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#06070D]/90 via-black/20 to-transparent flex items-end justify-between p-3.5">
                          <span className="text-xs font-medium text-slate-200">
                            Short
                          </span>
                          <span className="w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:bg-red-500 transition-colors">
                            <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                          </span>
                        </div>
                      </button>

                      <div className="p-4 flex items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold text-white truncate">
                          {shortItem.title}
                        </h3>
                        {safeYt && (
                          <a
                            href={safeYt}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${shortItem.title} on YouTube`}
                            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/5 shrink-0"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </article>
                  </Tilt3DCard>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
