import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/siteData';

interface BrandLogoProps {
  size?: 'header' | 'footer';
}

export default function BrandLogo({ size = 'header' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const heightClass = size === 'footer' ? 'h-12' : 'h-10';

  if (imgFailed) {
    return (
      <div className={`${heightClass} flex items-center gap-2 px-1`}>
        <svg
          className="w-7 h-7 shrink-0"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="14" stroke="#0B4A8B" strokeWidth="2.5" />
          <ellipse cx="16" cy="16" rx="7" ry="14" stroke="#5A943B" strokeWidth="2" />
          <line x1="2" y1="16" x2="30" y2="16" stroke="#0B4A8B" strokeWidth="2" />
          <circle cx="24" cy="9" r="3" fill="#68B83F" />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="font-headline font-extrabold text-sm tracking-tight text-light-primary whitespace-nowrap">
            J.O.U
          </span>
          <span className="font-body font-semibold text-[10px] tracking-wider uppercase text-light-secondary whitespace-nowrap">
            Technologies
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={BRAND_LOGO_URL}
      alt="J.O.U Technologies International Ltd."
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${heightClass} w-auto object-contain`}
    />
  );
}
