import React, { useState } from 'react';
import { Code2, Gamepad2, ImageOff, Smartphone } from 'lucide-react';
import { sanitizeExternalUrl } from '@/src/lib/urlSafety';
import { CatalogType } from '@/src/types/portfolio';

interface AppLogoProps {
  title: string;
  type: CatalogType;
  iconUrl?: string;
  accentColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AppLogo: React.FC<AppLogoProps> = ({
  title,
  type,
  iconUrl,
  accentColor,
  size = 'md',
}) => {
  const [imgError, setImgError] = useState(false);
  const safeSrc = sanitizeExternalUrl(iconUrl);

  const sizeClass =
    size === 'sm'
      ? 'w-12 h-12 rounded-xl'
      : size === 'lg'
      ? 'w-20 h-20 sm:w-24 sm:h-24 rounded-2xl'
      : 'w-14 h-14 rounded-xl';

  const iconClass = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-10 h-10' : 'w-7 h-7';

  if (safeSrc && !imgError) {
    return (
      <div
        className={`${sizeClass} shrink-0 overflow-hidden bg-slate-900 border border-white/10`}
      >
        <img
          src={safeSrc}
          alt={`${title} icon`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const Icon = type === 'game' ? Gamepad2 : title.toLowerCase().includes('tool') ? Code2 : Smartphone;
  const fallbackBg = accentColor || (type === 'game' ? '#4C1D95' : '#1D4ED8');

  return (
    <div
      style={{ background: `linear-gradient(135deg, ${fallbackBg}, #0F172A)` }}
      className={`${sizeClass} shrink-0 flex items-center justify-center text-white border border-white/15`}
      aria-hidden="true"
    >
      <Icon className={iconClass} strokeWidth={1.8} />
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
  const safeSrc = sanitizeExternalUrl(url);

  if (!safeSrc || error) {
    return (
      <div className="shrink-0 w-44 sm:w-52 aspect-[9/16] rounded-xl bg-slate-900 border border-white/10 flex flex-col items-center justify-center p-4 text-center text-xs text-slate-400 gap-2">
        <ImageOff className="w-5 h-5 text-slate-500" />
        <span>Preview unavailable</span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 w-44 sm:w-52 aspect-[9/16] rounded-xl overflow-hidden bg-slate-900 border border-white/10 hover:border-blue-500/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
    >
      <img
        src={safeSrc}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setError(true)}
        className="w-full h-full object-cover"
      />
    </button>
  );
};
