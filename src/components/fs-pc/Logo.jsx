import React from 'react';
import logoDark from '@/assets/logo-dark.webp';
import logoLight from '@/assets/logo-light.webp';

// The FSPC logo. light: the pale version, for dark backgrounds.
// The original files are in brand/.
export default function Logo({ light = false, className = 'h-7' }) {
  return (
    <img
      src={light ? logoLight : logoDark}
      alt="FSPC"
      width={light ? 683 : 429}
      height={light ? 120 : 75}
      className={`w-auto ${className}`}
    />
  );
}
