import React from 'react';

// Hand-Drawn 5-Petal Flower Doodle
export const DoodleFlower: React.FC<{ className?: string; color?: string; size?: number }> = ({
  className = '',
  color = 'currentColor',
  size = 32,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`inline-block animate-pulse-slow ${className}`}
  >
    <path d="M24 16C26 10 32 10 32 16C36 14 40 18 36 22C42 24 40 30 34 30C36 36 30 38 26 33C24 38 18 36 20 30C14 30 14 24 18 22C14 18 18 14 22 16Z" />
    <circle cx="25" cy="24" r="3" fill={color} />
  </svg>
);

// Hand-Drawn Rising Steam Doodle
export const DoodleSteam: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = 'currentColor',
}) => (
  <svg
    width="64"
    height="96"
    viewBox="0 0 64 96"
    fill="none"
    stroke={color}
    strokeWidth="3"
    strokeLinecap="round"
    className={className}
  >
    <path d="M28 90C22 75 36 60 28 45C20 30 38 15 26 5" />
    <path d="M42 85C36 72 48 58 40 42C32 28 46 16 38 8" />
  </svg>
);

// Hand-Drawn Sparkle / Cross Star
export const DoodleSparkle: React.FC<{ className?: string; color?: string; size?: number }> = ({
  className = '',
  color = 'currentColor',
  size = 24,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    className={className}
  >
    <path d="M16 2V30M2 16H30M7 7L25 25M25 7L7 25" />
  </svg>
);

// Hand-Drawn Crema Coffee Drip
export const DoodleDrip: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = 'currentColor',
}) => (
  <svg
    width="120"
    height="40"
    viewBox="0 0 120 40"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 5 C15 5, 20 25, 25 25 C30 25, 35 10, 45 10 C55 10, 60 35, 65 35 C70 35, 75 12, 85 12 C95 12, 100 28, 105 28 C110 28, 115 5, 118 5" />
    <circle cx="25" cy="30" r="2" fill={color} />
    <circle cx="65" cy="38" r="2.5" fill={color} />
    <circle cx="105" cy="33" r="2" fill={color} />
  </svg>
);

// Hand-Drawn Exclamation Mark Doodle
export const DoodleExclamation: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = 'currentColor',
}) => (
  <svg
    width="20"
    height="36"
    viewBox="0 0 20 36"
    fill="none"
    stroke={color}
    strokeWidth="3"
    strokeLinecap="round"
    className={className}
  >
    <path d="M6 4L12 20" />
    <circle cx="11" cy="29" r="2.5" fill={color} />
  </svg>
);

// Hand-Drawn Dashed Halo Ring
export const DoodleDashedHalo: React.FC<{ className?: string; color?: string; size?: number }> = ({
  className = '',
  color = 'currentColor',
  size = 180,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeDasharray="4 4"
    strokeLinecap="round"
    className={className}
  >
    <circle cx="50" cy="50" r="45" />
  </svg>
);

// Hand-Drawn Handwritten Script Label Underline
export const DoodleSwooshUnderline: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = 'currentColor',
}) => (
  <svg
    width="160"
    height="20"
    viewBox="0 0 160 20"
    fill="none"
    stroke={color}
    strokeWidth="3"
    strokeLinecap="round"
    className={className}
  >
    <path d="M5 12 C40 18, 90 2, 155 10 C130 16, 80 18, 50 14" />
  </svg>
);
