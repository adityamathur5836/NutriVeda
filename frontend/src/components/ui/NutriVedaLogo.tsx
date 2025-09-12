'use client';

interface NutriVedaLogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export default function NutriVedaLogo({ className = '', width = 200, height = 50 }: NutriVedaLogoProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 400 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-green-500"
      >
        {/* NutriVeda Text */}
        <text
          x="20"
          y="70"
          fontSize="48"
          fontWeight="400"
          fontFamily="Inter, sans-serif"
          fill="currentColor"
          className="select-none"
        >
          nutriveda
        </text>
        
        {/* Decorative dot above 'i' */}
        <circle
          cx="228"
          cy="25"
          r="6"
          fill="currentColor"
          className="opacity-80"
        />
      </svg>
    </div>
  );
}

// Alternative text-based version for smaller spaces
export function NutriVedaLogoText({ className = '', size = 'lg' }: { className?: string; size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  return (
    <div className={`flex items-center ${className}`}>
      <span className={`font-light text-green-500 ${sizeClasses[size]} tracking-wide`}>
        nutriveda
      </span>
      <span className="w-2 h-2 bg-green-500 rounded-full ml-1 opacity-80"></span>
    </div>
  );
}

// Icon version for small spaces
export function NutriVedaIcon({ className = '', size = 40 }: { className?: string; size?: number }) {
  return (
    <div className={`flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <div className="relative">
        <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-sm">
          <span className="text-white font-bold text-lg">N</span>
        </div>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full opacity-80"></div>
      </div>
    </div>
  );
}
