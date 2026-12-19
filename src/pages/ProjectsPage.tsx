import React, { useState } from 'react';
import { ArrowRight, Code2, Download, ExternalLink, Gamepad2, Smartphone } from 'lucide-react';
import { Tilt3DCard } from '@/src/components/Tilt3DCard';
import { APPS_DATA, GAMES_DATA, PROJECTS_DATA } from '@/src/data/siteData';
import { buildHashPath } from '@/src/lib/router';
import { sanitizeExternalUrl } from '@/src/lib/urlSafety';
import { ProjectItem } from '@/src/types/portfolio';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const [category, setCategory] = useState<'All' | ProjectItem['category']>('All');

  // Combine real software projects with any real catalog apps/games (zero YouTube mixing)
  const combinedProjects: ProjectItem[] = [
    ...PROJECTS_DATA,
    ...APPS_DATA.map((app) => ({
      id: `app-${app.slug}`,
      title: app.title,
      category: 'Android App' as const,
      description: app.tagline || app.description,
      technologies: app.technologies?.length ? app.technologies : ['Android', app.category],
      imageUrl: app.screenshots[0] || app.iconUrl || undefined,
      demoUrl: `#/apps/${app.slug}`,
      downloadUrl: app.downloadUrl || undefined,
    })),
    ...GAMES_DATA.map((game) => ({
      id: `game-${game.slug}`,
      title: game.title,
      category: 'Mobile Game' as const,
      description: game.tagline || game.description,
      technologies: game.technologies?.length ? game.technologies : ['Android', game.category],
      imageUrl: game.screenshots[0] || game.iconUrl || undefined,
      demoUrl: `#/games/${game.slug}`,
      downloadUrl: game.downloadUrl || undefined,
    })),
  ];

  const categories: Array<'All' | ProjectItem['category']> = [
    'All',
    'Android App',
    'Mobile Game',
    'Web App',
    'Software',
  ];

  const filtered = combinedProjects.filter(
    (item) => category === 'All' || item.category === category
  );

  const handleOpenDemo = (e: React.MouseEvent, url: string) => {
    if (url.startsWith('#/')) {
      e.preventDefault();
      onNavigate(url.slice(1));
    }
  };

  return (
    <div className="bg-[#06070D] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-sm font-medium text-blue-400">Software Development</p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Projects
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
              Actual software, web apps, Android applications, and mobile games built by Rudra Kushwaha. Video content lives separately in the YouTube tab.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter development projects"
            className="inline-flex items-center gap-1 p-1 bg-[#0C101C] border border-white/10 rounded-xl overflow-x-auto max-w-full"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`min-h-[36px] px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 studio-card rounded-2xl p-10 sm:p-14 text-center">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400">
              {category === 'Mobile Game' ? (
                <Gamepad2 className="w-7 h-7" />
              ) : category === 'Android App' ? (
                <Smartphone className="w-7 h-7" />
              ) : (
                <Code2 className="w-7 h-7" />
              )}
            </div>
            <h2 className="mt-5 font-display text-xl font-bold text-white">
              No {category === 'All' ? 'projects' : `${category} projects`} published yet
            </h2>
            <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
              Only verified real projects are listed here — no invented placeholders or fake URLs.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {category !== 'All' && (
                <button
                  type="button"
                  onClick={() => setCategory('All')}
                  className="min-h-[42px] px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors cursor-pointer"
                >
                  Show All Projects
                </button>
              )}
              <a
                href={buildHashPath('/youtube')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/youtube');
                }}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
              >
                <span>Open YouTube Tab</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => {
              const isHashDemo = project.demoUrl?.startsWith('#/');
              const safeDemo = isHashDemo
                ? project.demoUrl
                : sanitizeExternalUrl(project.demoUrl);
              const safeDownload = sanitizeExternalUrl(project.downloadUrl);
              const safeRepo = sanitizeExternalUrl(project.sourceCodeUrl);

              return (
                <Tilt3DCard key={project.id} maxTilt={3.5} className="rounded-2xl">
                  <article className="studio-card studio-card-hover rounded-2xl overflow-hidden h-full flex flex-col">
                    {project.imageUrl && (
                      <div className="aspect-video w-full bg-[#0A0E1A] overflow-hidden border-b border-white/10">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium text-blue-400">
                          {project.category}
                        </p>
                        <h2 className="mt-1.5 font-display text-lg font-semibold text-white leading-snug">
                          {project.title}
                        </h2>
                        <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                          {project.description}
                        </p>
                        <p className="mt-4 text-xs text-slate-500">
                          {project.technologies.join(' · ')}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                        {safeDemo && (
                          <a
                            href={safeDemo}
                            target={isHashDemo ? undefined : '_blank'}
                            rel={isHashDemo ? undefined : 'noopener noreferrer'}
                            onClick={(e) => handleOpenDemo(e, safeDemo)}
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                          >
                            <span>{isHashDemo ? 'Open Project' : 'Live Demo'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {safeDownload && (
                          <a
                            href={safeDownload}
                            download
                            rel="noopener noreferrer"
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 text-xs font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </a>
                        )}

                        {safeRepo && (
                          <a
                            href={safeRepo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[38px] inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white"
                          >
                            <span>Source</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
