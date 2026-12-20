import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Play } from 'lucide-react';
import { DeveloperAvatar } from '@/src/components/DeveloperAvatar';
import { DEVELOPER_PROFILE } from '@/src/data/siteData';

export const ContactPage: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyChannel = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.youtubeChannelUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="bg-[#06070D] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-white/10">
          <p className="text-sm font-medium text-blue-400">Connect</p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Contact
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
            Official public channel and location details configured for this portfolio. No fake contact forms, emails, or phone numbers are listed.
          </p>
        </div>

        <div className="mt-10 studio-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <DeveloperAvatar size="lg" alt="Rudra Kushwaha portrait" />
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-2xl font-bold text-white">
              {DEVELOPER_PROFILE.name}
            </h2>
            <p className="text-sm font-medium text-blue-400 mt-0.5">
              {DEVELOPER_PROFILE.brandName} · YouTube Creator ({DEVELOPER_PROFILE.handle})
            </p>
            <p className="mt-2 text-sm text-slate-400 inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
              <span>{DEVELOPER_PROFILE.location}</span>
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="studio-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-red-400 text-sm font-medium">
                <Play className="w-4 h-4 fill-red-400" />
                <span>Official YouTube Channel</span>
              </div>
              <p className="mt-2 font-display text-lg font-semibold text-white">
                {DEVELOPER_PROFILE.handle}
              </p>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Reach out through comments on the latest app showcase, game devlog, or Short on YouTube.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={DEVELOPER_PROFILE.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors"
              >
                <span>Open YouTube</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleCopyChannel}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-blue-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied URL' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          <div className="studio-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-purple-400">Location &amp; Google Profile</p>
              <p className="mt-2 font-display text-lg font-semibold text-white">
                {DEVELOPER_PROFILE.location}
              </p>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Independent student developer building mobile-first apps, games, and web portfolios under {DEVELOPER_PROFILE.brandName}.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={DEVELOPER_PROFILE.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors"
              >
                <span>Google Business Profile (Rudra kushwaha)</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
