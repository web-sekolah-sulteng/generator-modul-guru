import React from 'react';

interface SchoolLogoProps {
  className?: string;
  size?: number;
}

const SCHOOL_LOGO_SRC = './assets/aistudio/810118ab-a9d1-4be4-b88d-ff3922cbf45e_0ee1d8ee.png';

export const SchoolLogo: React.FC<SchoolLogoProps> = ({ className = '', size = 120 }) => {
  return (
    <img
      src={SCHOOL_LOGO_SRC}
      alt="Logo SMA Negeri 1 Lampasio"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`object-contain select-none ${className}`}
      onError={(e) => {
        const img = e.currentTarget;
        if (img.dataset.retried === '1') {
          img.dataset.retried = '2';
          img.src = './logo-sman1-lampasio.png';
        } else if (!img.dataset.retried) {
          img.dataset.retried = '1';
          img.src = '/assets/aistudio/810118ab-a9d1-4be4-b88d-ff3922cbf45e_0ee1d8ee.png';
        }
      }}
    />
  );
};
