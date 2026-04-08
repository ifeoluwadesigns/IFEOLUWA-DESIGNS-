import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 40 }: LogoProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Outer Circle */}
        <circle cx="50" cy="50" r="48" fill="black" />
        <circle cx="50" cy="50" r="44" stroke="white" strokeWidth="1" />
        
        {/* Text Paths */}
        <defs>
          <path id="topPath" d="M 20,50 A 30,30 0 1,1 80,50" />
          <path id="bottomPath" d="M 20,50 A 30,30 0 1,0 80,50" />
        </defs>
        
        <text fill="white" fontSize="10" fontWeight="800" letterSpacing="2">
          <textPath href="#topPath" startOffset="50%" textAnchor="middle">
            IFEOLUWA
          </textPath>
        </text>
        
        <text fill="white" fontSize="10" fontWeight="800" letterSpacing="2">
          <textPath href="#bottomPath" startOffset="50%" textAnchor="middle" side="right">
            DESIGNS
          </textPath>
        </text>

        {/* Side Dots */}
        <circle cx="15" cy="50" r="3" fill="white" />
        <circle cx="85" cy="50" r="3" fill="white" />

        {/* Center Monogram "id" */}
        <g transform="translate(35, 38) scale(0.6)">
          <rect x="0" y="15" width="12" height="40" fill="white" />
          <circle cx="6" cy="5" r="6" fill="white" />
          <path 
            d="M 20,15 L 20,55 L 32,55 L 32,45 C 32,45 45,45 45,35 C 45,25 32,25 32,25 L 32,15 Z" 
            fill="white" 
          />
        </g>
      </svg>
    </div>
  );
}
