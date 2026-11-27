import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Custom botanical leaf crest + Vaayu Nest Naturals Ayurvedic wordmark
 * inspired directly by the VNN brand identity reference.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
}) => {
  const isLight = variant === 'light';
  const titleColor = isLight ? 'text-[#FAF6EC]' : 'text-[#0F3B26]';
  const subColor = isLight ? 'text-[#E4BD5A]' : 'text-[#7C5F1C]';
  const leafPrimary = isLight ? '#E4BD5A' : '#185735';
  const leafSecondary = isLight ? '#A8D5BA' : '#2E7D4B';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 30 : 38}
        height={compact ? 30 : 38}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="22"
          cy="22"
          r="20.5"
          stroke={isLight ? '#D4A843' : '#C59630'}
          strokeWidth="1.25"
          strokeOpacity="0.85"
        />
        <circle
          cx="22"
          cy="22"
          r="17.5"
          stroke={leafPrimary}
          strokeWidth="0.75"
          strokeOpacity="0.45"
        />
        {/* Center upward leaf */}
        <path
          d="M22 9.5C25.2 13.6 26.2 18.2 22 25.5C17.8 18.2 18.8 13.6 22 9.5Z"
          fill={leafPrimary}
        />
        {/* Left botanical leaf */}
        <path
          d="M11.2 18.2C15.5 17.7 19.2 20.1 21.4 26.2C15.7 25.8 12.1 22.8 11.2 18.2Z"
          fill={leafSecondary}
        />
        {/* Right botanical leaf */}
        <path
          d="M32.8 18.2C28.5 17.7 24.8 20.1 22.6 26.2C28.3 25.8 31.9 22.8 32.8 18.2Z"
          fill={leafSecondary}
        />
        {/* Gold stem arc */}
        <path
          d="M14 29.5C17.5 31.5 26.5 31.5 30 29.5"
          stroke={isLight ? '#E4BD5A' : '#B08222'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {compact ? (
        <span className={`font-display text-lg sm:text-xl font-bold tracking-tight ${titleColor}`}>
          Vaayu Nest
        </span>
      ) : (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-xl font-bold tracking-tight ${titleColor}`}>
            Vaayu Nest
          </span>
          <span className={`mt-0.5 text-[10px] font-semibold tracking-[0.18em] ${subColor}`}>
            NATURALS · AYURVEDIC
          </span>
        </span>
      )}
    </span>
  );
};
