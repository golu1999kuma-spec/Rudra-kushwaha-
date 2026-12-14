import React, { useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { Tilt3DCard } from '@/src/components/Tilt3DCard';
import { DeveloperProfile } from '@/src/types/portfolio';

interface HeroAboutSectionProps {
  profile: DeveloperProfile;
  totalApps: number;
  totalDownloads: number;
  onExploreApps: () => void;
}

interface ProfilePhotoFrameProps {
  src: string;
  alt: string;
  caption: string;
  subcaption: string;
}

const ProfilePhotoFrame: React.FC<ProfilePhotoFrameProps> = ({
  src,
  alt,
  caption,
  subcaption,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <Tilt3DCard maxTilt={5} className="h-full rounded-2xl">
      <figure className="flex flex-col bg-white border border-slate-200/90 shadow-sm rounded-2xl overflow-hidden h-full">
        <div className="relative aspect-[4/4.35] w-full bg-slate-100 overflow-hidden">
          {!hasError && src ? (
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100 text-slate-600">
              <span className="font-display text-2xl font-bold text-slate-800">RK</span>
              <span className="mt-2 text-xs text-slate-500">{alt}</span>
            </div>
          )}
        </div>
        <figcaption className="px-4 py-3.5 border-t border-slate-100 bg-white">
          <p className="text-sm font-semibold text-slate-900 truncate">{caption}</p>
          <p className="text-xs text-slate-500 truncate mt-0.5">{subcaption}</p>
        </figcaption>
      </figure>
    </Tilt3DCard>
  );
};

export const HeroAboutSection: React.FC<HeroAboutSectionProps> = ({
  profile,
  totalApps,
  totalDownloads,
  onExploreApps,
}) => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white border-b border-slate-200/80"
    >
      {/* Subtle 3D Architectural Grid & Depth Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(15, 23, 42, 0.08) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Grounded Developer Identity & Story */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-medium text-[#01875F]">
                {profile.location}
              </p>

              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 text-balance leading-[1.08]">
                {profile.name}
              </h1>

              <p className="mt-3 text-lg sm:text-xl font-medium text-slate-700 text-balance">
                {profile.headline}
              </p>

              <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                <p>{profile.bio}</p>
                <p>{profile.entrepreneurialNote}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreApps}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#01875F] hover:bg-[#01704F] active:scale-[0.98] rounded-xl shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01875F]"
              >
                <span>Browse Apps &amp; Games</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <a
                href={profile.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 active:scale-[0.98] rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <Play className="w-4 h-4 text-red-600 fill-red-600" />
                <span>YouTube Channel (@vo-rk)</span>
              </a>
            </div>
          </motion.div>

          {/* Right: 3D Depth-Layered Photo Showcase (PHOTO_1_URL & PHOTO_2_URL / ImgBB) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Subtle Floating 3D Geometric Backdrop Planes */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 -right-4 w-48 h-48 rounded-3xl bg-[#01875F]/8 border border-[#01875F]/15 animate-float-3d pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 -left-4 w-40 h-40 rounded-3xl bg-slate-200/70 border border-slate-300/60 animate-float-3d-counter pointer-events-none"
            />

            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch h-full">
              <ProfilePhotoFrame
                src={profile.photo1Url}
                alt="Rudra Kushwaha portrait — mobile-first AI developer from Dhanbad"
                caption="Rudra Kushwaha"
                subcaption={`${profile.age} years old · ${profile.schoolClass} student`}
              />
              <ProfilePhotoFrame
                src={profile.photo2Url}
                alt="Rudra Kushwaha at his study desk in Dhanbad, Jharkhand"
                caption="Study &amp; Build Desk"
                subcaption="Dhanbad, Jharkhand, India"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Live Metrics Strip */}
        <div className="mt-10 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">Student &amp; Builder</p>
            <p className="mt-1 font-display text-lg font-semibold text-slate-900 tabular-nums">
              {profile.age} Years · {profile.schoolClass}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Published Releases</p>
            <p className="mt-1 font-display text-lg font-semibold text-slate-900 tabular-nums">
              {totalApps} {totalApps === 1 ? 'App & Game' : 'Apps & Games'}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Verified APK Downloads</p>
            <p className="mt-1 font-display text-lg font-semibold text-slate-900 tabular-nums">
              {totalDownloads.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Direct Access</p>
            <p className="mt-1 font-display text-lg font-semibold text-slate-900">
              No Login Required
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
