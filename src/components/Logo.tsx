import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  lightText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  customLogoUrl?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showText = true,
  lightText = true,
  size = 'md',
  customLogoUrl,
}) => {
  const sizeMap = {
    sm: { icon: 'w-7 h-7', text: 'text-sm', sub: 'text-[9px]' },
    md: { icon: 'w-9 h-9', text: 'text-base', sub: 'text-[10px]' },
    lg: { icon: 'w-12 h-12', text: 'text-xl', sub: 'text-xs' },
    xl: { icon: 'w-16 h-16', text: 'text-2xl', sub: 'text-sm' },
  };

  const dims = sizeMap[size];

  if (customLogoUrl) {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <img
          src={customLogoUrl}
          alt="Rohlfing Concept"
          className={`${dims.icon} object-contain max-h-12`}
        />
        {showText && (
          <div className="flex flex-col leading-none">
            <span
              className={`font-extrabold tracking-wider ${
                lightText ? 'text-white' : 'text-slate-900'
              } ${dims.text}`}
            >
              ROHLFING
            </span>
            <span
              className={`font-semibold tracking-[0.25em] text-blue-500 uppercase ${dims.sub}`}
            >
              CONCEPT
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 group select-none cursor-pointer ${className}`}>
      {/* High precision SVG of the Rohlfing Concept Camera Logo */}
      <div className={`relative ${dims.icon} flex items-center justify-center shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(37,99,235,0.25)] transition-transform duration-300 group-hover:scale-105"
        >
          {/* Top flash mount bar */}
          <line x1="22" y1="23" x2="32" y2="23" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className={lightText ? 'text-white' : 'text-slate-900'} />

          {/* Camera main body outline */}
          <path
            d="M 18 74 L 18 30 C 18 26 21 23 25 23 L 42 23 C 45 23 48 20 50 17 C 52 17 58 17 60 17 L 60 17"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className={lightText ? 'text-white' : 'text-slate-900'}
          />

          {/* Bottom camera baseline */}
          <path
            d="M 18 74 L 46 74"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className={lightText ? 'text-white' : 'text-slate-900'}
          />

          {/* Blue accent top right curve */}
          <path
            d="M 60 17 C 62 17 64 20 67 25 C 70 30 74 30 78 30 L 84 30 C 84 38 84 41 84 46"
            stroke="#2563EB"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Styled RC Monogram Inside Camera */}
          {/* 'R' left stem & angled loop */}
          <path
            d="M 30 38 L 30 78"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            className={lightText ? 'text-white' : 'text-slate-900'}
          />
          <path
            d="M 30 38 L 47 28 L 47 52 L 30 62"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinejoin="round"
            className={lightText ? 'text-white' : 'text-slate-900'}
          />
          <path
            d="M 38 57 L 51 78"
            stroke="currentColor"
            strokeWidth="3.8"
            strokeLinecap="round"
            className={lightText ? 'text-white' : 'text-slate-900'}
          />

          {/* 'C' angled right bracket */}
          <path
            d="M 53 25 L 72 35 L 72 65 L 53 79"
            stroke="currentColor"
            strokeWidth="3.8"
            strokeLinejoin="round"
            strokeLinecap="round"
            className={lightText ? 'text-white' : 'text-slate-900'}
          />

          {/* Camera Lens Assembly on the Right */}
          <circle cx="74" cy="54" r="15" stroke="currentColor" strokeWidth="3" className={lightText ? 'text-white' : 'text-slate-900'} />
          <circle cx="74" cy="54" r="11" stroke="currentColor" strokeWidth="2.5" className={lightText ? 'text-white' : 'text-slate-900'} />
          <circle cx="74" cy="54" r="7" fill="currentColor" className={lightText ? 'text-white' : 'text-slate-900'} />
          {/* Lens reflection crescent accent */}
          <path
            d="M 70 50 A 6 6 0 0 1 76 50"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-black tracking-[0.08em] ${
              lightText ? 'text-white' : 'text-slate-900'
            } ${dims.text}`}
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
          >
            ROHLFING
          </span>
          <span
            className={`font-bold tracking-[0.28em] text-blue-500 uppercase mt-0.5 ${dims.sub}`}
          >
            CONCEPT
          </span>
        </div>
      )}
    </div>
  );
};
