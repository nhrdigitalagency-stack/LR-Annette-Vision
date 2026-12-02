import { useId } from 'react';
import type { SocialProfile } from '../data/annetteData';

interface SocialLogoProps {
  id: SocialProfile['id'];
  className?: string;
}

export function SocialLogo({ id, className = 'h-6 w-6' }: SocialLogoProps) {
  const uid = useId().replace(/:/g, '');
  const igGradientId = `ig-brand-grad-${uid}`;

  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#0A66C2" />
          <path
            fill="#FFFFFF"
            d="M7.55 9.5H5.05V18h2.5V9.5ZM6.3 5.5a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9ZM18.95 13.15c0-2.5-1.34-3.85-3.4-3.85-1.57 0-2.27.86-2.66 1.47V9.5H10.4c.03.7 0 8.5 0 8.5h2.49v-4.75c0-.25.02-.51.09-.69.2-.51.66-1.04 1.43-1.04 1.01 0 1.41.78 1.41 1.93V18h2.49v-4.85Z"
          />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#1877F2" />
          <path
            fill="#FFFFFF"
            d="M15.12 12.78l.49-3.17h-3.04V7.55c0-.87.42-1.71 1.79-1.71h1.38V3.14S14.49 2.9 13.3 2.9c-2.5 0-4.13 1.52-4.13 4.26v2.45H6.38v3.17h2.79v7.66a11.1 11.1 0 0 0 3.4 0v-7.66h2.55Z"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={igGradientId} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="50%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill={`url(#${igGradientId})`} />
          <rect
            x="5.2"
            y="5.2"
            width="13.6"
            height="13.6"
            rx="4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="3.2" fill="none" stroke="#FFFFFF" strokeWidth="1.75" />
          <circle cx="16.1" cy="7.9" r="1" fill="#FFFFFF" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#111111" />
          <path
            fill="#25F4EE"
            d="M14.3 5.2h-1.85v9.25a2.1 2.1 0 1 1-1.5-2v-1.95a4.05 4.05 0 1 0 3.35 3.99V9.6a5.4 5.4 0 0 0 3.15 1.01V8.76a3.55 3.55 0 0 1-3.15-3.56Z"
            transform="translate(-0.45 -0.35)"
          />
          <path
            fill="#FE2C55"
            d="M14.3 5.2h-1.85v9.25a2.1 2.1 0 1 1-1.5-2v-1.95a4.05 4.05 0 1 0 3.35 3.99V9.6a5.4 5.4 0 0 0 3.15 1.01V8.76a3.55 3.55 0 0 1-3.15-3.56Z"
            transform="translate(0.45 0.35)"
          />
          <path
            fill="#FFFFFF"
            d="M14.3 5.2h-1.85v9.25a2.1 2.1 0 1 1-1.5-2v-1.95a4.05 4.05 0 1 0 3.35 3.99V9.6a5.4 5.4 0 0 0 3.15 1.01V8.76a3.55 3.55 0 0 1-3.15-3.56Z"
          />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="1.5" y="4.5" width="21" height="15" rx="4.2" fill="#FF0000" />
          <path fill="#FFFFFF" d="M10 9.15v5.7L15.1 12 10 9.15Z" />
        </svg>
      );
  }
}
