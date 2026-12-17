import React from 'react';

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-gray-900 text-gray-400 py-8 sm:py-10 lg:py-12 border-t border-orange-500/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
        <div className="flex items-center justify-center sm:justify-start">
          <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 shadow-sm">
            <img
              src="/logo.png.png"
              alt="Yumbitee Logo"
              className="h-9 sm:h-12 lg:h-14 w-auto object-contain scale-110 sm:scale-125 origin-center sm:origin-left transition-transform"
            />
          </div>
        </div>

        <p className="text-xs sm:text-sm text-center sm:text-right text-gray-400 leading-relaxed">
          © {new Date().getFullYear()} Yumbitee Smart Vending • Jaipur. All rights reserved.
        </p>
      </div>
    </footer>
  );
}