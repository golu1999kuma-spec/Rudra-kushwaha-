import React from 'react';
import { ExternalLink } from 'lucide-react';
import { DeveloperProfile } from '@/src/types/portfolio';

interface FooterProps {
  profile: DeveloperProfile;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  return (
    <footer
      id="developer-info"
      className="bg-[#FAFAFA] border-t border-slate-200/90 py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-200/80">
          <div>
            <p className="font-display text-base font-bold text-slate-900">
              {profile.name}
            </p>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {profile.age}-year-old {profile.schoolClass} student, mobile-first AI developer, and Android app &amp; game creator from {profile.location}.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-semibold text-slate-900">
              Store Access
            </p>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              All apps and games are available for direct APK download. Visitors can browse, rate, and comment freely with zero login required.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-semibold text-slate-900">
              Official Links
            </p>
            <div className="mt-2 flex flex-col items-start gap-2 text-sm">
              <a
                href={profile.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#01875F] hover:underline font-medium"
              >
                <span>YouTube (@vo-rk)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="#catalog"
                className="text-slate-600 hover:text-slate-900 hover:underline"
              >
                Browse App &amp; Game Catalog
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <p>Built for fast mobile discovery and direct APK releases</p>
        </div>
      </div>
    </footer>
  );
};
