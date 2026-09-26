import React from 'react';

interface SchoolLogoProps {
  className?: string;
  size?: number;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({ className = 'w-12 h-12', size = 48 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer Shield Emblem */}
      <path
        d="M50 5 L90 20 V50 C90 75 50 95 50 95 C50 95 10 75 10 50 V20 L50 5 Z"
        fill="#0284c7"
        stroke="#0369a1"
        strokeWidth="3"
      />
      {/* Inner Shield */}
      <path
        d="M50 12 L82 24 V48 C82 68 50 86 50 86 C50 86 18 68 18 48 V24 L50 12 Z"
        fill="#f0f9ff"
        stroke="#bae6fd"
        strokeWidth="2"
      />
      {/* Open Book (Pendidikan) */}
      <path
        d="M30 45 C38 43 45 44 50 47 C55 44 62 43 70 45 V65 C62 63 55 64 50 67 C45 64 38 63 30 65 V45 Z"
        fill="#ffffff"
        stroke="#0369a1"
        strokeWidth="2"
      />
      <line x1="50" y1="47" x2="50" y2="67" stroke="#0369a1" strokeWidth="2" />
      {/* Torch / Flame (Ilmu Pengetahuan) */}
      <path
        d="M50 25 C47 30 44 34 47 38 C49 40 51 40 53 38 C56 34 53 30 50 25 Z"
        fill="#f59e0b"
      />
      <circle cx="50" cy="35" r="3" fill="#ef4444" />
      {/* Five Stars of Pancasila */}
      <circle cx="36" cy="22" r="2.5" fill="#f59e0b" />
      <circle cx="43" cy="18" r="2.5" fill="#f59e0b" />
      <circle cx="50" cy="16" r="3" fill="#f59e0b" />
      <circle cx="57" cy="18" r="2.5" fill="#f59e0b" />
      <circle cx="64" cy="22" r="2.5" fill="#f59e0b" />
      {/* Rice & Cotton wreath subtle arcs */}
      <path
        d="M24 38 C22 50 26 62 34 70"
        stroke="#10b981"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M76 38 C78 50 74 62 66 70"
        stroke="#f59e0b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Ribbon with Lampasio */}
      <rect x="25" y="74" width="50" height="12" rx="4" fill="#0369a1" />
      <text
        x="50"
        y="82"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="7"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        SMAN 1 LAMPASIO
      </text>
    </svg>
  );
};
