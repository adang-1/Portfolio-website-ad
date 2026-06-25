import React from 'react';

// Official LinkedIn Logo SVG paths
export const LinkedInLogo = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    className={className}
    fill="currentColor"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

// Standard solid envelope mail SVG matching other filled icons
export const EmailLogo = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    className={className}
    fill="currentColor"
  >
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
  </svg>
);

// High-quality Phone/WhatsApp handset SVG
export const PhoneLogo = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    className={className}
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.08 6.08l1.09-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

// Location Pin SVG
export const LocationLogo = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    className={className}
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

// Verint Systems logo: Corporate dark blue "V" Chevron
export const VerintLogo = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g fill="#005B94">
      {/* Precision dark blue "V" glyph */}
      <path d="M12 18h16l22 48L72 18h16L55 82H45z" />
    </g>
  </svg>
);

// NICE Systems logo: Word "NICE" in bold black font with curved blue corporate colors
export const NiceLogo = () => (
  <svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg">
    <g>
      {/* Thick, clean black text */}
      <text 
        x="5" 
        y="29" 
        fontFamily="system-ui, -apple-system, sans-serif" 
        fontSize="25" 
        fontWeight="800" 
        fill="#111111" 
        letterSpacing="-0.5"
      >
        NICE
      </text>
      {/* Blue curves next to it */}
      <path d="M78 8 C92 8, 102 17, 102 28" fill="none" stroke="#005B94" strokeWidth="4" strokeLinecap="round"/>
      <path d="M87 14 C97 14, 105 21, 105 28" fill="none" stroke="#00B2F2" strokeWidth="3.2" strokeLinecap="round"/>
    </g>
  </svg>
);

// Custom styled SVG for Witness Systems logo (Classic shield/eye/W badge)
export const WitnessLogo = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g fill="#003366">
      <path d="M10 25 L50 10 L90 25 L50 90 Z" opacity="0.15" />
      <path d="M20 30 L50 18 L80 30 L50 78 Z" fill="none" stroke="#003366" strokeWidth="6" />
      <path d="M35 48 L45 58 L65 38" fill="none" stroke="#D4A373" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);
