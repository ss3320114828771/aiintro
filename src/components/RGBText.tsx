import React from 'react';

interface RGBTextProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * RGBText Component
 * Provides a high-end, moving gradient effect to text.
 */
const RGBText: React.FC<RGBTextProps> = ({ children, className = "" }) => {
  return (
    <span className={`
      relative font-black
      text-transparent bg-clip-text 
      bg-linear-to-r from-[#ff0000] via-[#00ff00] to-[#ff0000]
      animate-text-flow
      ${className}
    `}>
      {children}
    </span>
  );
};

export default RGBText;