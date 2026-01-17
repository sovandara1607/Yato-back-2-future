import React from 'react';

export const MovieClipsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2"/>
      <path d="M12 20v2"/>
      <path d="m22 12-2 0"/>
      <path d="m4 12-2 0"/>
      <path d="m19.78 4.22-1.42 1.42"/>
      <path d="m7.64 18.36-1.42 1.42"/>
      <path d="m19.78 19.78-1.42-1.42"/>
      <path d="m7.64 5.64-1.42-1.42"/>
    </svg>
);
