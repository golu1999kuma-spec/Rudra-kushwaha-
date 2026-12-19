import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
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
} from '@/src/data/siteData';
import { buildHashPath } from '@/src/lib/router';
import { getYouTubeThumbnailUrl } from '@/src/lib/youtube';
import { CertificationItem, ProjectItem } from '@/src/types/portfolio';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onViewCertificate: (cert: CertificationItem) => void;
  onPlayProject: (project: ProjectItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onViewCertificate,
  onPlayProject,
}) => {
  const [bannerError, setBannerError] = useState(false);

  const featuredApps = APPS_DATA.slice(0, 3);
  const featuredGames = GAMES_DATA.slice(0, 3);
  const latestProjects = PROJECTS_DATA.filter((p) => p.type === 'video').slice(0, 3);
  const primaryCert = CERTIFICATIONS_DATA[0];

  const videoCount = PROJECTS_DATA.filter((p) => p.type === 'video').length;
  const shortCount = PROJECTS_DATA.filter((p) => p.type === 'short').length;

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#06070D]">
      {/* 1. Three.js Interactive 3D Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-tech-grid">
        {/* Subtle ambient radial gradient behind the hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 w-[560px] h-[560px] rounded-full bg-blue-600/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-0 w-[440px] h-[440px] rounded-full bg-purple-600/15 blur-[110px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left: Identity & Quick Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative z-10"
            >
              <div className="flex items-center gap-4">
                <DeveloperAvatar size="lg" alt="Rudra Kushwaha circular portrait" />
                <div>
                  <p className="text-sm font-medium text-blue-400">
                    {DEVELOPER_PROFILE.brandName} · {DEVELOPER_PROFILE.handle}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {DEVELOPER_PROFILE.location}
                  </p>
                </div>
              </div>

              <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance leading-[1.06]">
                {DEVELOPER_PROFILE.name}
              </h1>

              <p className="mt-3 text-lg sm:text-xl font-medium bg-gradient-to-r from-blue-300 via-sky-200 to-purple-300 bg-clip-text text-transparent">
                {DEVELOPER_PROFILE.headline}
              </p>

              <p className="mt-5 text-[15px] sm:text-base text-slate-300 leading-relaxed max-w-xl">
                {DEVELOPER_PROFILE.shortIntro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={buildHashPath('/apps')}
                  onClick={(e) => go(e, '/apps')}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl shadow-[0_0_24px_-6px_rgba(59,130,246,0.55)] transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore Apps</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={buildHashPath('/games')}
                  onClick={(e) => go(e, '/games')}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-100 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <Gamepad2 className="w-4 h-4 text-purple-400" />
                  <span>Games</span>
                </a>

                <a
                  href={buildHashPath('/projects')}
                  onClick={(e) => go(e, '/projects')}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white border border-transparent hover:border-white/10 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Watch Projects</span>
                </a>
              </div>
            </motion.div>

            {/* Right: Unobstructed Interactive Three.js 3D Stage */}
            <div className="lg:col-span-6 h-[300px] sm:h-[380px] lg:h-[440px] relative">
              <HeroScene3D />
            </div>
          </div>

          {/* Grounded Real Metrics Strip (100% factual local data only) */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs font-medium text-slate-400">Developer Identity</p>
              <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                {DEVELOPER_PROFILE.age} yrs · {DEVELOPER_PROFILE.schoolClass}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">YouTube Showcases</p>
              <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                {videoCount} Videos · {shortCount} Shorts
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">Verified Certifications</p>
              <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                {CERTIFICATIONS_DATA.length} Google Credential
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">Catalog Releases</p>
              <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                {APPS_DATA.length} Apps · {GAMES_DATA.length} Games
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VORK Developer Profile Cover Banner (original aspect ratio preserved) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Creator Brand Banner
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Official {DEVELOPER_PROFILE.brandName} visual identity for apps, game dev, and mobile game design.
            </p>
          </div>
          <a
            href={buildHashPath('/about')}
            onClick={(e) => go(e, '/about')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap"
          >
            <span>About Rudra</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="studio-card rounded-2xl overflow-hidden">
          {!bannerError ? (
            <img
              src={DEVELOPER_PROFILE.bannerUrl}
              alt="VORK banner — All Apps, Game Dev, Mobile Game Design"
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
              <p className="mt-2 text-sm text-slate-300">
                Apps · Game Dev · Mobile Game Design
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. Featured Apps & Featured Games Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-18">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Featured Apps */}
          <div className="studio-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Smartphone className="w-5 h-5 text-blue-400" />
                  <h2 className="font-display text-xl font-bold text-white">
                    Featured Apps
                  </h2>
                </div>
                <a
                  href={buildHashPath('/apps')}
                  onClick={(e) => go(e, '/apps')}
                  className="text-sm font-medium text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>View all</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {featuredApps.length > 0 ? (
                <div className="mt-5 space-y-3">
                  {featuredApps.map((app) => (
                    <a
                      key={app.slug}
                      href={buildHashPath(`/apps/${app.slug}`)}
                      onClick={(e) => go(e, `/apps/${app.slug}`)}
                      className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 transition-colors"
                    >
                      <AppLogo
                        title={app.title}
                        type="app"
                        iconUrl={app.iconUrl}
                        accentColor={app.accentColor}
                        size="sm"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-sm font-semibold text-white truncate">
                          {app.title}
                        </p>
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {app.category} · v{app.version} · {app.fileSize}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-5 text-sm text-slate-400 leading-relaxed">
                  No static app releases are listed yet. Visit the Apps directory to search and browse releases as they are added directly to the local data file.
                </p>
              )}
            </div>
          </div>

          {/* Featured Games */}
          <div className="studio-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Gamepad2 className="w-5 h-5 text-purple-400" />
                  <h2 className="font-display text-xl font-bold text-white">
                    Featured Games
                  </h2>
                </div>
                <a
                  href={buildHashPath('/games')}
                  onClick={(e) => go(e, '/games')}
                  className="text-sm font-medium text-purple-400 hover:text-purple-300 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>View all</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {featuredGames.length > 0 ? (
                <div className="mt-5 space-y-3">
                  {featuredGames.map((game) => (
                    <a
                      key={game.slug}
                      href={buildHashPath(`/games/${game.slug}`)}
                      onClick={(e) => go(e, `/games/${game.slug}`)}
                      className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 transition-colors"
                    >
                      <AppLogo
                        title={game.title}
                        type="game"
                        iconUrl={game.iconUrl}
                        accentColor={game.accentColor}
                        size="sm"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-sm font-semibold text-white truncate">
                          {game.title}
                        </p>
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {game.category} · v{game.version} · {game.fileSize}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-5 text-sm text-slate-400 leading-relaxed">
                  No static game builds are listed yet. Visit the Games section for the dedicated discovery layout and future APK releases.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Latest Projects (Real @vo-rk YouTube Showcases) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Latest Projects &amp; Devlogs
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Real app-building and game-design videos published on YouTube ({DEVELOPER_PROFILE.handle}).
            </p>
          </div>
          <a
            href={buildHashPath('/projects')}
            onClick={(e) => go(e, '/projects')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 whitespace-nowrap"
          >
            <span>All {PROJECTS_DATA.length} showcases</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {latestProjects.map((project) => (
            <Tilt3DCard key={project.id} maxTilt={3.5} className="rounded-2xl">
              <article className="studio-card studio-card-hover rounded-2xl overflow-hidden h-full flex flex-col">
                <button
                  type="button"
                  onClick={() => onPlayProject(project)}
                  className="group relative aspect-video w-full bg-slate-950 overflow-hidden cursor-pointer block"
                  aria-label={`Play ${project.title}`}
                >
                  <img
                    src={getYouTubeThumbnailUrl(project.videoId)}
                    alt={project.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06070D]/90 via-black/25 to-transparent flex items-end justify-between p-4">
                    <span className="text-xs font-medium text-slate-200">
                      Video Showcase
                    </span>
                    <span className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:bg-blue-500 transition-colors">
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                    </span>
                  </div>
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-base font-semibold text-white leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <span className="truncate">{project.technologies.join(' · ')}</span>
                    <a
                      href={project.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 shrink-0 ml-2"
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
