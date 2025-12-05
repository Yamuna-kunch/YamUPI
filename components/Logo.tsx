import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-10 w-auto" }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Yam UPI Logo"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
      
      {/* Abstract Y Shape - Zoomed in and thick */}
      <path 
        d="M20 20 L50 60 L80 20" 
        stroke="url(#logoGradient)" 
        strokeWidth="16" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M50 60 L50 90" 
        stroke="url(#logoGradient)" 
        strokeWidth="16" 
        strokeLinecap="round"
      />
      
      {/* Decorative dot for modern feel */}
      <circle cx="50" cy="50" r="6" fill="#ffffff" />
    </svg>
  );
};
