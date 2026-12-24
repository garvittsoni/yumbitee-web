import React, { useState } from 'react';
import { Play, QrCode, MousePointerClick, PackageCheck, Sparkles, AlertCircle } from 'lucide-react';

const guidePoints = [
  {
    title: '1. Browse & Select',
    desc: 'Touchscreen par snacks/drinks dekhein, slot button press karein, aur item select karein.',
    icon: MousePointerClick
  },
  {
    title: '2. UPI / Cashless Pay',
    desc: 'Screen par QR code scan karke ya tap-to-pay se turant payment complete karein.',
    icon: QrCode
  },
  {
    title: '3. Collect from Tray',
    desc: 'Dispense hone ke baad neeche pickup tray se apna item aasani se nikaal lein.',
    icon: PackageCheck
  }
];

export default function HowToUseVideoSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [videoError, setVideoError] = useState(false);

  return (
    <section
      id="how-to-use-video"
      className="py-12 sm:py-16 lg:py-24 bg-[#fffdf9] border-t border-orange-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 rounded-full bg-orange-100 text-orange-700 text-[11px] sm:text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Yumbitee Jaipur • Video Guide</span>
          </div>
          <h2 className="mt-3 sm:mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
            How to Use the Yumbitee Jaipur Machine
          </h2>
          <p className="mt-2.5 sm:mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
            Dekhein kaise screen se item select karte hain, pay karte hain, aur pickup tray se collect karte hain.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Video Player Box */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-orange-200/80 bg-gray-950 shadow-lg">
              {videoError ? (
                <div className="aspect-video flex flex-col items-center justify-center p-5 sm:p-6 text-center text-gray-200 bg-gray-900">
                  <AlertCircle className="w-7 h-7 sm:w-8 sm:h-8 text-orange-400 mb-2 shrink-0" />
                  <p className="font-semibold text-sm sm:text-base">Video file load nahi ho pa rahi hai.</p>
                  <p className="text-xs text-gray-400 mt-1 break-all">
                    File ko <code>frontend/public/yumbitee-how-to-use..mp4</code> par rakhein.
                  </p>
                </div>
              ) : (
                <video
                  src="https://res.cloudinary.com/dn0pwidh2/video/upload/v1798090902/yumbitee-how-to-use._v6z956.mp4"
                  poster="/logo.png"
                  controls
                  playsInline
                  preload="metadata"
                  onError={() => setVideoError(true)}
                  className="w-full aspect-video object-cover bg-black"
                />
              )}
            </div>
          </div>

          {/* Step Highlights Side Panel */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-4">
            {guidePoints.map(({ title, desc, icon: Icon }, idx) => (
              <button
                key={title}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition cursor-pointer flex items-start gap-3.5 sm:gap-4 ${
                  activeStep === idx
                    ? 'bg-orange-50/90 border-orange-400 shadow-sm'
                    : 'bg-white border-gray-200 hover:border-orange-200'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">{title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              </button>
            ))}

            <div className="pt-1 sm:pt-2">
              <a
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 sm:py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-orange-600 active:scale-[0.99] transition text-sm sm:text-base"
              >
                <Play className="w-4 h-4 shrink-0" />
                <span>Apne Area Mein Machine Lagwayein</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}