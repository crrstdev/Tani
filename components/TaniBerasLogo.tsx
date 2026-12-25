import React from 'react';

interface TaniBerasLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  showWordmark?: boolean;
}

export function TaniBerasLogo({
  variant = 'dark',
  className = '',
  showWordmark = true,
}: TaniBerasLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#173D2B]';
  const tileBg = variant === 'light' ? '#FFFFFF' : '#173D2B';
  const grainFill = variant === 'light' ? '#173D2B' : '#FFFFFF';
  const accentGrainFill = variant === 'light' ? '#A7CE7E' : '#D4E8B6';
  const leafFill = variant === 'light' ? '#4D8B43' : '#8BC34A';
  const lowerArcOpacity = variant === 'light' ? 0.35 : 0.45;
  const lowerArcStroke = variant === 'light' ? '#173D2B' : '#FFFFFF';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill={tileBg} />
        <path
          d="M30.5 41.5C21 38.2 16.5 29.5 18 19.5C25.5 21 30.8 27.6 31.2 38.8"
          fill={leafFill}
        />
        <path
          d="M35.5 13C41.2 16.4 44.5 22.8 43.4 29.8C42.4 35.4 38.7 39.4 34.4 40.8C31.4 35.8 31 28.6 32.6 22C33.4 18.6 34.3 15.6 35.5 13Z"
          fill={grainFill}
        />
        <path
          d="M44.5 25.5C47.4 28.2 48.3 32.8 46.2 36.7C44.8 39.2 42.3 40.8 39.8 41.2C39.2 37.8 40.2 33.4 42 29.8C42.8 28.2 43.7 26.8 44.5 25.5Z"
          fill={accentGrainFill}
        />
        <path
          d="M14 48.5C21.8 42.8 42.2 42.8 50 48.5"
          stroke={leafFill}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M21 53C26.5 49.4 37.5 49.4 43 53"
          stroke={lowerArcStroke}
          strokeOpacity={lowerArcOpacity}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span className={`text-lg font-bold tracking-tight ${textColor}`}>
          TaniBeras
        </span>
      )}
    </span>
  );
}
