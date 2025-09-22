import React from 'react';

// Logo Component for Velocity Freight Logistics
function Logo({ size = 'default', showText = true, className = '', textColor = 'default' }) {
  const sizeClasses = {
    small: 'h-8 w-8',
    default: 'h-10 w-10',
    large: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  const textSizes = {
    small: 'text-lg',
    default: 'text-xl',
    large: 'text-2xl',
    xl: 'text-3xl'
  };

  const textColors = {
    default: {
      primary: 'text-blue-900',
      secondary: 'text-orange-500'
    },
    white: {
      primary: 'text-white',
      secondary: 'text-orange-300'
    }
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* SVG Logo */}
      <div className={`${sizeClasses[size]} flex-shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background Circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="url(#gradient1)"
            stroke="#1e40af"
            strokeWidth="2"
          />
          
          {/* Speed Lines */}
          <path
            d="M20 30 L35 30 M20 40 L40 40 M20 50 L35 50 M20 60 L40 60 M20 70 L35 70"
            stroke="#f97316"
            strokeWidth="3"
            strokeLinecap="round"
          />
          
          {/* Truck/Truck Icon */}
          <g transform="translate(50, 50)">
            {/* Truck Body */}
            <rect
              x="-15"
              y="-8"
              width="30"
              height="16"
              rx="2"
              fill="#1e40af"
            />
            
            {/* Truck Cab */}
            <rect
              x="-15"
              y="-12"
              width="12"
              height="8"
              rx="1"
              fill="#1e40af"
            />
            
            {/* Wheels */}
            <circle
              cx="-8"
              cy="8"
              r="4"
              fill="#374151"
            />
            <circle
              cx="8"
              cy="8"
              r="4"
              fill="#374151"
            />
            
            {/* Speed Motion Lines */}
            <path
              d="M15 -5 L25 -5 M15 0 L22 0 M15 5 L25 5"
              stroke="#f97316"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
          
          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1e40af" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      {/* Company Text */}
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold ${textColors[textColor].primary} ${textSizes[size]} leading-tight`}>
            Velocity
          </span>
          <span className={`font-semibold ${textColors[textColor].secondary} ${textSizes[size]} leading-tight -mt-1`}>
            Freight Logistics
          </span>
        </div>
      )}
    </div>
  );
}

export default Logo;
