import React from 'react';

interface NovaLogoProps {
  variant?: 'light' | 'dark' | 'brand';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  subtitleText?: string;
  className?: string;
}

export const NovaLogo: React.FC<NovaLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
  subtitleText = 'STUDIO ARCHIVE',
  className = '',
}) => {
  const isDarkCanvas = variant === 'light'; // Light logo on dark canvas
  
  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const titleSize = size === 'sm' ? 'text-xs sm:text-sm' : size === 'lg' ? 'text-lg sm:text-2xl' : 'text-sm sm:text-base';
  const subtitleSize = size === 'sm' ? 'text-[8px] sm:text-[9px]' : size === 'lg' ? 'text-[10px] sm:text-xs' : 'text-[9px] sm:text-[10px]';

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {/* Precision Geometric Monogram Vector */}
      <div 
        className={`${iconSize} rounded-xl flex items-center justify-center transition-transform hover:scale-105 duration-200 shrink-0 ${
          isDarkCanvas 
            ? 'bg-gradient-to-br from-white via-slate-100 to-slate-300 text-[#111318] shadow-md shadow-white/5' 
            : 'bg-gradient-to-br from-[#111318] via-[#1c202a] to-[#2b303f] text-white shadow-sm'
        }`}
      >
        <svg 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-5/6 h-5/6"
        >
          {/* Architectural Minimalist Diamond/Facet Symbol */}
          <path 
            d="M16 4L26 14L16 28L6 14L16 4Z" 
            stroke="currentColor" 
            strokeWidth="1.75" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="opacity-90"
          />
          {/* Stylized Inner N Geometry */}
          <path 
            d="M11 19V11L21 21V13" 
            stroke="currentColor" 
            strokeWidth="1.75" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
          {/* Precision Center Vertex Dot */}
          <circle cx="16" cy="16" r="1.25" fill="currentColor" className="opacity-80" />
        </svg>
      </div>

      {/* Luxury Wordmark Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span 
            className={`font-display font-extrabold tracking-[-0.03em] leading-none ${titleSize} ${
              isDarkCanvas ? 'text-white' : 'text-[#111318]'
            }`}
          >
            NOVA<span className="font-light ml-1 opacity-90">WEAR</span>
          </span>
        </div>
        {showSubtitle && (
          <span 
            className={`font-mono font-semibold tracking-[0.22em] uppercase mt-0.5 leading-none ${subtitleSize} ${
              isDarkCanvas ? 'text-slate-400' : 'text-[#6f7484]'
            }`}
          >
            {subtitleText}
          </span>
        )}
      </div>
    </div>
  );
};
