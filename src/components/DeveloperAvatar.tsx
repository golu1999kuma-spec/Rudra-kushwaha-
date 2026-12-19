import React, { useState } from 'react';
import { MASKED_PORTRAIT_URL } from '@/src/data/siteData';

interface DeveloperAvatarProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  alt?: string;
  ring?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<DeveloperAvatarProps['size']>, string> = {
  xs: 'w-8 h-8',
  sm: 'w-9 h-9',
  md: 'w-14 h-14',
  lg: 'w-24 h-24',
  xl: 'w-32 h-32 sm:w-36 sm:h-36',
};

/**
 * Circular masked-character developer avatar used consistently across
 * the logo, navbar, hero, About section, and Contact identity card.
 */
export const DeveloperAvatar: React.FC<DeveloperAvatarProps> = ({
  size = 'sm',
  alt = 'Rudra Kushwaha masked character portrait',
  ring = true,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`${SIZE_CLASSES[size]} shrink-0 rounded-full overflow-hidden bg-[#0F172A] ${
        ring
          ? 'ring-2 ring-blue-500/45 shadow-[0_0_24px_-6px_rgba(59,130,246,0.5)]'
          : ''
      } ${className}`}
    >
      {!failed ? (
        <img
          src={MASKED_PORTRAIT_URL}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700 text-white font-display font-bold text-xs">
          RK
        </div>
      )}
    </div>
  );
};
