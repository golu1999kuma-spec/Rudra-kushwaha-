import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { buildHashPath } from '@/src/lib/router';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#06070D] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <a
          href={buildHashPath('/')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </a>

        <div className="pb-6 border-b border-white/10">
          <h1 className="font-display text-3xl font-bold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Last updated: December 2026
          </p>
        </div>

        <div className="studio-card rounded-2xl p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              Static Website Architecture
            </h2>
            <p className="mt-2 text-slate-400">
              This portfolio and app hub is a purely static frontend website. It does not operate a backend server, does not connect to any database, and does not provide user accounts, logins, or server-side form collection.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              Personal Data Collection
            </h2>
            <p className="mt-2 text-slate-400">
              This website does not collect, store, sell, or transmit your personal information. There are no analytics trackers, advertising pixels, or server-side cookies created by this site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              External Links &amp; Embedded Videos
            </h2>
            <p className="mt-2 text-slate-400">
              When you choose to play an embedded YouTube video preview, media is loaded from YouTube&apos;s privacy-enhanced domain (<code className="font-mono text-xs text-blue-300">youtube-nocookie.com</code>). Visiting external links such as YouTube or future direct APK download destinations is governed by the privacy policies of those third-party services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              Download Safety
            </h2>
            <p className="mt-2 text-slate-400">
              Configured download and external URLs are validated to allow only standard HTTP/HTTPS or same-origin relative file paths before being exposed as interactive links.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
