import React from 'react';

/**
 * JeshmaLogo component that displays the real brand logo image.
 * Uses public/logo.png (served at /logo.png) to ensure consistency across Navbar and Footer.
 */
export default function JeshmaLogo({ className = "h-12 w-12", showText = true, lightTheme = false }) {
  return (
    <div className="flex items-center gap-3 select-none">
      {/* Real brand logo image */}
      <img
        src="/logo.png"
        alt="Jeshma Pharmaceuticals Logo"
        className={`${className} object-contain transition-transform duration-300 hover:scale-105`}
      />

      {/* Corporate Label */}
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`font-display font-bold tracking-tight text-lg ${lightTheme ? 'text-white' : 'text-brand-dark'}`}>
            JESHMA
          </span>
          <span className={`text-[10px] font-semibold tracking-[0.2em] font-sans ${lightTheme ? 'text-brand-blueLight' : 'text-brand-green'}`}>
            PHARMACEUTICALS
          </span>
        </div>
      )}
    </div>
  );
}
