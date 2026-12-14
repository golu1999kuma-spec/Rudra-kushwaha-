import React, { useState } from 'react';
import { Code2, Cpu, Gamepad2, ImageOff, Smartphone } from 'lucide-react';
import { AppCategory } from '@/src/types/portfolio';

interface AppLogoProps {
  title: string;
  category: AppCategory;
  logoUrl?: string;
  accentColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

const CATEGORY_COLORS: Record<AppCategory, string> = {
  Apps: '#01875F',
  Games: '#1D4ED8',
  Tools: '#0F766E',
};

export const AppLogo: React.FC<AppLogoProps> = ({
  title,
  category,
  logoUrl,
  accentColor,
  size = 'md',
}) => {
  const [imgError, setImgError] = useState(false);
  const bgColor = accentColor || CATEGORY_COLORS[category] || '#01875F';

  const sizeClasses =
    size === 'sm'
      ? 'w-12 h-12 rounded-xl'
      : size === 'lg'
      ? 'w-20 h-20 sm:w-24 sm:h-24 rounded-2xl'
      : 'w-16 h-16 rounded-2xl';

  const iconClasses =
    size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';

  if (logoUrl && !imgError) {
    return (
      <div
        className={`${sizeClasses} shrink-0 overflow-hidden bg-slate-100 border border-slate-200/80 shadow-xs`}
      >
        <img
          src={logoUrl}
          alt={`${title} app icon`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const Icon =
    category === 'Games'
      ? Gamepad2
      : category === 'Tools'
      ? Code2
      : title.toLowerCase().includes('ai')
      ? Cpu
      : Smartphone;

  return (
    <div
      style={{ backgroundColor: bgColor }}
      className={`${sizeClasses} shrink-0 flex items-center justify-center text-white shadow-sm select-none`}
      aria-hidden="true"
    >
      <Icon className={iconClasses} strokeWidth={1.9} />
    </div>
  );
};

interface ScreenshotCardProps {
  url: string;
  alt: string;
  onClick: () => void;
}

export const ScreenshotImageCard: React.FC<ScreenshotCardProps> = ({
  url,
  alt,
  onClick,
}) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="shrink-0 w-44 sm:w-52 aspect-[9/16] rounded-xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center p-4 text-center text-xs text-slate-500 gap-2">
        <ImageOff className="w-5 h-5 text-slate-400" />
        <span>Screenshot unavailable</span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 w-44 sm:w-52 aspect-[9/16] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 hover:border-slate-300 transition-transform duration-200 hover:scale-[1.02] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01875F]"
    >
      <img
        src={url}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setError(true)}
        className="w-full h-full object-cover"
      />
    </button>
  );
};
