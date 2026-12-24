import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Why Yumbitee', href: '#problem' },
  { label: 'Features', href: '#features' },
  { label: 'Food & Inquiry', href: '#contact' },
  { label: 'Feedback', href: '#feedback' },
  { label: 'Locations', href: '#locations' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky z-50 transition-all duration-500 ease-out ${
        scrolled
          ? 'top-3 sm:top-4 px-3 sm:px-6'
          : 'top-0 px-0'
      }`}
    >
      <div
        className={`mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-500 ease-out ${
          scrolled
            ? 'max-w-5xl h-20 rounded-full bg-white/60 backdrop-blur-xl border border-white/60 shadow-[0_10px_30px_rgba(0,0,0,0.08)]'
            : 'max-w-7xl h-24 rounded-none bg-white/90 backdrop-blur border-b border-gray-100'
        }`}
      >
        {/* Brand Logo */}
        <a href="#" className="flex items-center shrink-0 transition-transform duration-300 ease-out">
          <img
            src="https://res.cloudinary.com/dn0pwidh2/image/upload/v1798090903/logo.png_kuas5u.png"
            alt="Yumbitee Logo"
            className="h-16 sm:h-28 w-auto max-w-none object-contain scale-[2.1] origin-left"
          />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-orange-600 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex px-4 py-2 rounded-full bg-orange-500/95 text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-300 shadow-sm"
          >
            Get a Machine
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-full text-gray-700 hover:bg-black/5 transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div
          className={`md:hidden mt-2 mx-auto px-4 py-4 space-y-3 bg-white/80 backdrop-blur-xl border border-white/60 shadow-lg transition-all duration-300 ${
            scrolled ? 'max-w-5xl rounded-3xl' : 'max-w-7xl rounded-2xl'
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 px-3 rounded-xl text-sm font-medium text-gray-800 hover:bg-orange-50/80 hover:text-orange-600 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center py-2.5 px-4 rounded-xl bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors duration-200"
          >
            Get a Machine
          </a>
        </div>
      )}
    </header>
  );
}