import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Code2,
  ExternalLink,
  Gamepad2,
  Play,
  Smartphone,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppLogo } from '@/src/components/AppArtwork';
import { DeveloperAvatar } from '@/src/components/DeveloperAvatar';
import { HeroScene3D } from '@/src/components/HeroScene3D';
import { Tilt3DCard } from '@/src/components/Tilt3DCard';
import {
  APPS_DATA,
  CERTIFICATIONS_DATA,
  DEVELOPER_PROFILE,
  GAMES_DATA,
  PROJECTS_DATA,
  YOUTUBE_VIDEOS,
} from '@/src/data/siteData';
import { buildHashPath } from '@/src/lib/router';
import { getYouTubeThumbnailUrl } from '@/src/lib/youtube';
import {
  CertificationItem,
  RealPhotoAsset,
  YouTubeVideoItem,
} from '@/src/types/portfolio';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onViewCertificate: (cert: CertificationItem) => void;
  onPlayVideo: (video: YouTubeVideoItem) => void;
}

const RealPhotoCard: React.FC<{ photo: RealPhotoAsset }> = ({ photo }) => {
  const [failed, setFailed] = useState(false);

  return (
    <Tilt3DCard maxTilt={3.5} className="rounded-2xl h-full">
      <figure className="studio-card studio-card-hover rounded-2xl overflow-hidden h-full flex flex-col">
        <div className="aspect-[4/4.25] w-full bg-[#0A0E1A] overflow-hidden">
          {!failed ? (
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-slate-400">
              Photograph unavailable
            </div>
          )}
        </div>
        <figcaption className="px-4 py-3.5 border-t border-white/10">
          <p className="font-display text-sm font-semibold text-white truncate">
            {photo.caption}
          </p>
          <p className="text-xs text-slate-400 truncate mt-0.5">{photo.subcaption}</p>
        </figcaption>
      </figure>
    </Tilt3DCard>
  );
};

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onViewCertificate,
  onPlayVideo,
}) => {
  const [bannerError, setBannerError] = useState(false);

  const featuredApps = APPS_DATA.slice(0, 3);
  const featuredGames = GAMES_DATA.slice(0, 3);
  const latestVideos = YOUTUBE_VIDEOS.filter((v) => v.type === 'video').slice(0, 3);
  const primaryCert = CERTIFICATIONS_DATA[0];

  const videoCount = YOUTUBE_VIDEOS.filter((p) => p.type === 'video').length;
  const shortCount = YOUTUBE_VIDEOS.filter((p) => p.type === 'short').length;

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#06070D]">
      {/* 1. Full-Hero Interactive Three.js WebGL 3D Section */}
      <section className="relative overflow-hidden border-b border-white/10 min-h-[540px] lg:min-h-[620px] flex items-center">
        {/* Real WebGL Three.js 3D Background spanning the entire Hero */}
        <div className="absolute inset-0 z-0">
          <HeroScene3D />
        </div>

        {/* Contrast gradient scrim for crisp foreground legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#06070D]/90 via-[#06070D]/65 to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            {/* Brand Logo Identity: Circular Masked-Character Portrait */}
            <div className="flex items-center gap-4">
              <DeveloperAvatar size="lg" alt="Rudra Kushwaha circular brand avatar" />
              <div>
                <p className="text-sm font-medium text-blue-400">
                  {DEVELOPER_PROFILE.brandName} · {DEVELOPER_PROFILE.handle}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {DEVELOPER_PROFILE.location}
                </p>
              </div>
            </div>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance leading-[1.06]">
              {DEVELOPER_PROFILE.name}
            </h1>

            <p className="mt-3 text-lg sm:text-xl font-medium text-blue-200">
              {DEVELOPER_PROFILE.headline}
            </p>

            <p className="mt-5 text-[15px] sm:text-base text-slate-300 leading-relaxed max-w-xl">
              {DEVELOPER_PROFILE.shortIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={buildHashPath('/apps')}
                onClick={(e) => go(e, '/apps')}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Apps</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={buildHashPath('/games')}
                onClick={(e) => go(e, '/games')}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-100 bg-[#0C101C]/90 hover:bg-[#161E34] border border-white/15 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Gamepad2 className="w-4 h-4 text-purple-400" />
                <span>Games</span>
              </a>

              <a
                href={buildHashPath('/youtube')}
                onClick={(e) => go(e, '/youtube')}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 bg-[#0C101C]/75 hover:bg-[#161E34] border border-white/10 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 text-red-400 fill-red-400" />
                <span>YouTube</span>
              </a>
            </div>
          </motion.div>

          {/* Grounded Real Metrics Strip */}
          <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl">
            <div>
              <p className="text-xs font-medium text-slate-400">Developer</p>
              <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                {DEVELOPER_PROFILE.age} yrs · {DEVELOPER_PROFILE.schoolClass}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">Development Projects</p>
              <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                {PROJECTS_DATA.length + APPS_DATA.length + GAMES_DATA.length} Listed
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">YouTube Channel</p>
              <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                {videoCount} Videos · {shortCount} Shorts
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">Certifications</p>
              <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                {CERTIFICATIONS_DATA.length} Google Credential
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Original Real Photographs of Rudra Kushwaha + VORK Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-18 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-medium text-blue-400">
              Meet the Developer
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Real identity behind {DEVELOPER_PROFILE.brandName}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              {DEVELOPER_PROFILE.bio}
            </p>
            <a
              href={buildHashPath('/about')}
              onClick={(e) => go(e, '/about')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors pt-1"
            >
              <span>Read full About profile</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {DEVELOPER_PROFILE.realPhotos.map((photo) => (
              <RealPhotoCard key={photo.src} photo={photo} />
            ))}
          </div>
        </div>

        {/* VORK Cover Banner (original aspect ratio preserved) */}
        <div className="studio-card rounded-2xl overflow-hidden">
          {!bannerError ? (
            <img
              src={DEVELOPER_PROFILE.bannerUrl}
              alt="VORK profile cover banner — All Apps, Game Dev, Mobile Game Design"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="w-full h-auto block object-contain bg-[#06070D]"
            />
          ) : (
            <div className="py-16 px-6 text-center bg-gradient-to-r from-[#0B1226] via-[#13112B] to-[#0B1226]">
              <p className="font-display text-3xl font-bold text-white tracking-wide">
                {DEVELOPER_PROFILE.brandName}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. Featured Apps, Games & Development Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-18">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="studio-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-blue-400" />
                  <h2 className="font-display text-lg font-bold text-white">Apps</h2>
                </div>
                <a
                  href={buildHashPath('/apps')}
                  onClick={(e) => go(e, '/apps')}
                  className="text-xs font-medium text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
                >
                  <span>Browse</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
              {featuredApps.length > 0 ? (
                <div className="mt-4 space-y-2.5">
                  {featuredApps.map((app) => (
                    <a
                      key={app.slug}
                      href={buildHashPath(`/apps/${app.slug}`)}
                      onClick={(e) => go(e, `/apps/${app.slug}`)}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10"
                    >
                      <AppLogo title={app.title} type="app" iconUrl={app.iconUrl} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white truncate">{app.title}</p>
                        <p className="text-xs text-slate-400 truncate">v{app.version}</p>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                  Android app discovery hub ready for verified APK releases.
                </p>
              )}
            </div>
          </div>

          <div className="studio-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="w-5 h-5 text-purple-400" />
                  <h2 className="font-display text-lg font-bold text-white">Games</h2>
                </div>
                <a
                  href={buildHashPath('/games')}
                  onClick={(e) => go(e, '/games')}
                  className="text-xs font-medium text-purple-400 hover:text-purple-300 inline-flex items-center gap-1"
                >
                  <span>Browse</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
              {featuredGames.length > 0 ? (
                <div className="mt-4 space-y-2.5">
                  {featuredGames.map((game) => (
                    <a
                      key={game.slug}
                      href={buildHashPath(`/games/${game.slug}`)}
                      onClick={(e) => go(e, `/games/${game.slug}`)}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10"
                    >
                      <AppLogo title={game.title} type="game" iconUrl={game.iconUrl} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white truncate">{game.title}</p>
                        <p className="text-xs text-slate-400 truncate">v{game.version}</p>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                  Dedicated mobile game discovery section ready for verified builds.
                </p>
              )}
            </div>
          </div>

          <div className="studio-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-sky-400" />
                  <h2 className="font-display text-lg font-bold text-white">Projects</h2>
                </div>
                <a
                  href={buildHashPath('/projects')}
                  onClick={(e) => go(e, '/projects')}
                  className="text-xs font-medium text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
                >
                  <span>View all</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="mt-4 space-y-2.5">
                {PROJECTS_DATA.slice(0, 2).map((proj) => (
                  <a
                    key={proj.id}
                    href={buildHashPath('/projects')}
                    onClick={(e) => go(e, '/projects')}
                    className="block p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 transition-colors"
                  >
                    <p className="text-sm font-semibold text-white">{proj.title}</p>
                    <p className="text-xs text-slate-400 mt-1">
                      {proj.category} · {proj.technologies.slice(0, 3).join(', ')}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Separate YouTube Channel Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              YouTube ({DEVELOPER_PROFILE.handle})
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Latest videos from the dedicated YouTube tab.
            </p>
          </div>
          <a
            href={buildHashPath('/youtube')}
            onClick={(e) => go(e, '/youtube')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-red-400 hover:text-red-300 whitespace-nowrap"
          >
            <span>Open YouTube Tab</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {latestVideos.map((video) => (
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06070D]/90 via-black/25 to-transparent flex items-end justify-between p-4">
                    <span className="text-xs font-medium text-slate-200">YouTube Video</span>
                    <span className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:bg-red-500 transition-colors">
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                    </span>
                  </div>
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <h3 className="font-display text-base font-semibold text-white leading-snug">
                    {video.title}
                  </h3>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <span>{DEVELOPER_PROFILE.handle}</span>
                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
                    >
                      <span>Watch</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            </Tilt3DCard>
          ))}
        </div>
      </section>

      {/* 5. Official Google Certification Preview */}
      {primaryCert && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="studio-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-blue-400 text-sm font-medium">
                <Award className="w-4 h-4" />
                <span>Verified Credential</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {primaryCert.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-slate-300">
                Issued by {primaryCert.issuer} · {primaryCert.recipient}
              </p>
              <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
                {primaryCert.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onViewCertificate(primaryCert)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>View Certificate</span>
                </button>
                <a
                  href={buildHashPath('/certifications')}
                  onClick={(e) => go(e, '/certifications')}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>Certifications Page</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => onViewCertificate(primaryCert)}
                className="w-full rounded-xl overflow-hidden bg-white p-2 border border-white/15 hover:border-blue-500/60 transition-colors cursor-pointer block shadow-lg"
                aria-label="Open full-size Google certification preview"
              >
                <img
                  src={primaryCert.imageUrl}
                  alt={`${primaryCert.title} by ${primaryCert.issuer}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain rounded"
                />
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
