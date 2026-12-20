import React from 'react';
import { ExternalLink } from 'lucide-react';
import { DeveloperAvatar } from '@/src/components/DeveloperAvatar';
import { DEVELOPER_PROFILE } from '@/src/data/siteData';
import { buildHashPath } from '@/src/lib/router';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#06070D] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3">
              <DeveloperAvatar size="sm" alt="Rudra Kushwaha avatar" ring={false} />
              <div>
                <p className="font-display text-base font-bold text-white">
                  {DEVELOPER_PROFILE.name}
                </p>
                <p className="text-xs text-slate-400">
                  {DEVELOPER_PROFILE.brandName} · {DEVELOPER_PROFILE.location}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              Static developer portfolio and app discovery hub. No accounts, no tracking, and no server-side database required.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-semibold text-white">Explore</p>
            <div className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {[
                ['Home', '/'],
                ['Apps', '/apps'],
                ['Games', '/games'],
                ['Projects', '/projects'],
                ['YouTube', '/youtube'],
                ['Certifications', '/certifications'],
                ['About', '/about'],
                ['Contact', '/contact'],
                ['Privacy', '/privacy'],
              ].map(([label, path]) => (
                <a
                  key={path}
                  href={buildHashPath(path)}
                  onClick={(e) => go(e, path)}
                  className="text-slate-400 hover:text-blue-300 transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-semibold text-white">Official Channel</p>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              Follow app devlogs, game previews, and Shorts on YouTube.
            </p>
            <div className="mt-4 flex flex-col items-start gap-2.5">
              <a
                href={DEVELOPER_PROFILE.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>YouTube ({DEVELOPER_PROFILE.handle})</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={DEVELOPER_PROFILE.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>Google Business Profile (Rudra kushwaha)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {DEVELOPER_PROFILE.name} ({DEVELOPER_PROFILE.brandName}). All rights reserved.
          </p>
          <a
            href={buildHashPath('/privacy')}
            onClick={(e) => go(e, '/privacy')}
            className="hover:text-slate-300 transition-colors"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};
