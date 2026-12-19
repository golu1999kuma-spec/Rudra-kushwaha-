import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { DeveloperAvatar } from '@/src/components/DeveloperAvatar';
import { Tilt3DCard } from '@/src/components/Tilt3DCard';
import { DEVELOPER_PROFILE } from '@/src/data/siteData';
import { buildHashPath } from '@/src/lib/router';
import { RealPhotoAsset } from '@/src/types/portfolio';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const RealPhotoFrame: React.FC<{ photo: RealPhotoAsset }> = ({ photo }) => {
  const [failed, setFailed] = useState(false);

  return (
    <Tilt3DCard maxTilt={3.5} className="rounded-2xl h-full">
      <figure className="studio-card studio-card-hover rounded-2xl overflow-hidden h-full flex flex-col">
        <div className="aspect-[4/4.3] w-full bg-[#0A0E1A] overflow-hidden">
          {!failed ? (
            <img
              src={photo.src}
              alt={photo.alt}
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

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [bannerError, setBannerError] = useState(false);

  return (
    <div className="bg-[#06070D] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* VORK Cover Banner preserving original aspect ratio */}
        <section className="studio-card rounded-2xl overflow-hidden">
          {!bannerError ? (
            <img
              src={DEVELOPER_PROFILE.bannerUrl}
              alt="VORK profile banner — All Apps, Game Dev, Mobile Game Design"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="w-full h-auto block object-contain bg-[#06070D]"
            />
          ) : (
            <div className="py-16 px-6 text-center bg-gradient-to-r from-blue-950 via-[#0E1025] to-purple-950">
              <p className="font-display text-3xl font-bold text-white">
                {DEVELOPER_PROFILE.brandName}
              </p>
            </div>
          )}
        </section>

        {/* Brand Identity Card (Circular Masked-Character Portrait) + Bio */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 studio-card rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center">
            <DeveloperAvatar size="xl" alt="Rudra Kushwaha masked character branding avatar" />
            <h1 className="mt-5 font-display text-2xl font-bold text-white">
              {DEVELOPER_PROFILE.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-blue-400">
              {DEVELOPER_PROFILE.brandName} · {DEVELOPER_PROFILE.handle}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {DEVELOPER_PROFILE.age} years old · {DEVELOPER_PROFILE.schoolClass} student
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              {DEVELOPER_PROFILE.location}
            </p>

            <div className="mt-6 w-full flex flex-col gap-2.5">
              <a
                href={DEVELOPER_PROFILE.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors"
              >
                <span>YouTube ({DEVELOPER_PROFILE.handle})</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={buildHashPath('/certifications')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/certifications');
                }}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
              >
                <span>View Certification</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="studio-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                About Me
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {DEVELOPER_PROFILE.bio}
              </p>

              <h3 className="mt-8 font-display text-lg font-semibold text-white">
                Development Philosophy
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed">
                {DEVELOPER_PROFILE.philosophy}
              </p>
            </div>

            <div className="studio-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                Interests
              </h2>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                {DEVELOPER_PROFILE.interests.map((interest) => (
                  <li
                    key={interest}
                    className="py-2.5 px-4 rounded-xl bg-white/[0.03] border border-white/10"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Original Real Photographs Section (Never Replaced or Removed) */}
        <section>
          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold text-white">
              Original Photographs
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Authentic developer photographs of Rudra Kushwaha in Dhanbad, Jharkhand — preserved separately from the {DEVELOPER_PROFILE.brandName} branding avatar.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
            {DEVELOPER_PROFILE.realPhotos.map((photo) => (
              <RealPhotoFrame key={photo.src} photo={photo} />
            ))}
          </div>
        </section>

        {/* Skills & Technologies */}
        <section>
          <h2 className="font-display text-2xl font-bold text-white mb-6">
            Skills &amp; Technologies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEVELOPER_PROFILE.skills.map((group) => (
              <div key={group.title} className="studio-card rounded-2xl p-5">
                <h3 className="font-display text-sm font-semibold text-blue-400">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
