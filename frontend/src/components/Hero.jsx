import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50 py-12 sm:py-16 lg:py-28">
      {/* Full Hero Chocolate Splash Layer (White BG removed via mix-blend-multiply) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <img
          src="https://res.cloudinary.com/dn0pwidh2/image/upload/v1798090893/chocolate-splashes_g2hrao.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-25 sm:opacity-35 mix-blend-multiply animate-hero-choco-splash"
        />
        {/* Soft gradient overlay taaki text aur machine clean dikhein */}
        <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-white/85 via-white/60 to-amber-50/65" />
      </div>

      {/* Main Hero Content & Machine */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
        {/* Left Content */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold mb-4 sm:mb-6">
            <Zap className="w-3.5 h-3.5 shrink-0" /> Next-Gen Smart Vending
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.15] sm:leading-tight">
            Fresh Snacks & Drinks,{' '}
            <span className="text-orange-500 block sm:inline">24/7 Instant Access.</span>
          </h1>

          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Yumbitee brings cashless, AI-monitored vending machines to offices, campuses, gyms, and residential complexes with zero maintenance hassle.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl bg-orange-500 text-white text-sm sm:text-base font-semibold hover:bg-orange-600 active:scale-[0.99] transition shadow-md"
            >
              Host a Machine <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl border border-gray-300 bg-white/95 text-gray-800 text-sm sm:text-base font-semibold hover:border-orange-400 hover:text-orange-600 transition"
            >
              Explore Features
            </a>
          </div>
        </div>

        {/* Right Vending Machine Image */}
        <div className="relative flex justify-center items-center mt-2 lg:mt-0">
          <div className="w-48 h-48 sm:w-72 sm:h-72 bg-orange-300/25 rounded-full blur-3xl absolute pointer-events-none" />
          <img
            src="https://res.cloudinary.com/dn0pwidh2/image/upload/v1798090911/yumbitee-machine.jpg_mhtk7t.png"
            alt="Yumbitee Smart Vending Machine"
            className="relative z-10 w-full max-w-[270px] sm:max-w-sm lg:max-w-md max-h-[340px] sm:max-h-[460px] object-contain drop-shadow-xl select-none"
          />
        </div>
      </div>
    </section>
  );
}