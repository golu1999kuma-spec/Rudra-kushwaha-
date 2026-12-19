import React, { useRef, useState } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Hardware-accelerated subtle 3D perspective tilt wrapper tuned for dark UI.
 * Automatically disables pointer tilt on touch devices and prefers-reduced-motion.
 */
export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 4.5,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)'
  );
  const [sheen, setSheen] = useState({ x: 50, y: 50, opacity: 0 });

  const isEnabled = () => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.matchMedia('(pointer: coarse)').matches) return false;
    return true;
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isEnabled() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * (maxTilt * 2);
    const rotX = (0.5 - py) * (maxTilt * 2);

    setTransform(
      `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(0)`
    );
    setSheen({ x: px * 100, y: py * 100, opacity: 0.14 });
  };

  const handleLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)');
    setSheen((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform,
        transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
      className={`relative ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        style={{
          opacity: sheen.opacity,
          background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(96, 165, 250, 0.45), rgba(168, 85, 247, 0.12) 45%, transparent 72%)`,
          transition: 'opacity 220ms ease-out',
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
      />
    </div>
  );
};
