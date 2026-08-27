import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'cream';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = true,
  className = '',
  onClick
}) => {
  const isLight = variant === 'light';
  
  const sizeConfig = {
    sm: { icon: 26, text: 'text-xl', tag: 'text-[9px]' },
    md: { icon: 34, text: 'text-2xl', tag: 'text-[10px]' },
    lg: { icon: 44, text: 'text-3xl', tag: 'text-xs' },
    xl: { icon: 56, text: 'text-4xl', tag: 'text-sm' }
  };

  const currentSize = sizeConfig[size];

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 select-none cursor-pointer group ${className}`}
      role="banner"
      aria-label="Adornify — Luxury Beauty & Jewellery Marketplace"
    >
      {/* Official Luxury Emblem Badge */}
      <div className="relative flex items-center justify-center shrink-0">
        <svg
          width={currentSize.icon}
          height={currentSize.icon}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105"
        >
          {/* Subtle Outer Luxury Gold Halo */}
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke="url(#goldGradient)"
            strokeWidth="1.5"
            strokeDasharray="4 2"
            opacity="0.8"
          />
          
          {/* Diamond Rhombus Facet */}
          <path
            d="M50 8L88 50L50 92L12 50L50 8Z"
            fill="url(#roseGoldSoft)"
            stroke="url(#goldGradient)"
            strokeWidth="1.5"
          />

          {/* Inner Petals / Crown Motif (Beauty & Jewellery Fusion) */}
          <path
            d="M50 22C50 22 62 38 62 50C62 56.6274 56.6274 62 50 62C43.3726 62 38 56.6274 38 50C38 38 50 22 50 22Z"
            fill="url(#deepPlumGradient)"
          />
          
          {/* Center Solitaire Star */}
          <path
            d="M50 36L52.5 45L61 47.5L52.5 50L50 59L47.5 50L39 47.5L47.5 45L50 36Z"
            fill="#FFF5F5"
          />
          <circle cx="50" cy="47.5" r="2" fill="#E6C280" />

          {/* Gradients */}
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C59B27" />
              <stop offset="50%" stopColor="#E6C280" />
              <stop offset="100%" stopColor="#B76E79" />
            </linearGradient>

            <linearGradient id="roseGoldSoft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2F4" />
              <stop offset="100%" stopColor="#F8D7DA" />
            </linearGradient>

            <linearGradient id="deepPlumGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5C1D2E" />
              <stop offset="100%" stopColor="#300B16" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <span
          className={`font-serif tracking-[0.22em] uppercase font-semibold leading-none ${currentSize.text} ${
            isLight ? 'text-[#FFF9F6]' : 'text-[#3E1120]'
          }`}
          style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
        >
          ADORNIFY
        </span>
        
        {showTagline && (
          <span
            className={`font-sans tracking-[0.26em] uppercase font-medium mt-1 leading-none ${currentSize.tag} ${
              isLight ? 'text-[#E6C280]' : 'text-[#A05D6D]'
            }`}
          >
            BEAUTY. JEWELRY. YOU.
          </span>
        )}
      </div>
    </div>
  );
};
