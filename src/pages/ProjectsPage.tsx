import React, { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { Tilt3DCard } from '@/src/components/Tilt3DCard';
import { DEVELOPER_PROFILE, PROJECTS_DATA } from '@/src/data/siteData';
import { sanitizeExternalUrl } from '@/src/lib/urlSafety';
import { getYouTubeThumbnailUrl } from '@/src/lib/youtube';
import { ProjectItem } from '@/src/types/portfolio';

interface ProjectsPageProps {
  onPlayProject: (project: ProjectItem) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onPlayProject }) => {
  const [filter, setFilter] = useState<'all' | 'video' | 'short'>('all');

  const filtered = PROJECTS_DATA.filter(
    (item) => filter === 'all' || item.type === filter
  );

  return (
    <div className="bg-[#06070D] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-sm font-medium text-blue-400">
              Showcases &amp; Devlogs · {DEVELOPER_PROFILE.handle}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Projects
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
              Real app-building walkthroughs, game design previews, and Shorts published on Rudra Kushwaha&apos;s YouTube channel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter projects"
              className="inline-flex items-center gap-1 p-1 bg-[#0C101C] border border-white/10 rounded-xl"
            >
              {(
                [
                  ['all', 'All'],
                  ['video', 'Videos'],
                  ['short', 'Shorts'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={filter === value}
                  onClick={() => setFilter(value)}
                  className={`min-h-[36px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === value
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <a
              href={DEVELOPER_PROFILE.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors whitespace-nowrap"
            >
              <Play className="w-4 h-4 text-red-400 fill-red-400" />
              <span>YouTube {DEVELOPER_PROFILE.handle}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => {
            const safeYt = sanitizeExternalUrl(project.youtubeUrl);
            const safeDemo = sanitizeExternalUrl(project.liveDemoUrl);
            const safeRepo = sanitizeExternalUrl(project.sourceCodeUrl);

            return (
              <Tilt3DCard key={project.id} maxTilt={3.5} className="rounded-2xl">
                <article className="studio-card studio-card-hover rounded-2xl overflow-hidden h-full flex flex-col">
                  <button
                    type="button"
                    onClick={() => onPlayProject(project)}
                    className={`group relative w-full ${
                      project.type === 'short' ? 'aspect-[4/3]' : 'aspect-video'
                    } bg-slate-950 overflow-hidden cursor-pointer block`}
                    aria-label={`Play ${project.title}`}
                  >
                    <img
                      src={project.imageUrl || getYouTubeThumbnailUrl(project.videoId)}
                      alt={project.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06070D]/90 via-black/20 to-transparent flex items-end justify-between p-4">
                      <span className="text-xs font-medium text-slate-200">
                        {project.type === 'short' ? 'YouTube Short' : 'Full Video'}
                      </span>
                      <span className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:bg-blue-500 transition-colors">
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      </span>
                    </div>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="font-display text-lg font-semibold text-white leading-snug">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                        {project.description}
                      </p>
                      <p className="mt-3 text-xs text-slate-500">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onPlayProject(project)}
                        className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>Play Preview</span>
                      </button>

                      {safeYt && (
                        <a
                          href={safeYt}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-blue-300 transition-colors"
                        >
                          <span>Open on YouTube</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {safeDemo && (
                        <a
                          href={safeDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {safeRepo && (
                        <a
                          href={safeRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white"
                        >
                          <span>Source Code</span>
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
      </div>
    </div>
  );
};
