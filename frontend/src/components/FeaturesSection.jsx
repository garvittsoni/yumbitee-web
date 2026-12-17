import React from 'react';
import { Smartphone, BarChart3, ShieldCheck, RefreshCw, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Smartphone,
    title: '100% Cashless Payments',
    desc: 'Seamless UPI, QR, debit/credit card, and tap-to-pay support for quick checkouts.',
    highlight: 'Instant UPI & QR receipts'
  },
  {
    icon: BarChart3,
    title: 'Real-Time Inventory',
    desc: 'Smart telemetry tracks stock levels live so best-sellers are restocked before running out.',
    highlight: 'Live stock visibility'
  },
  {
    icon: ShieldCheck,
    title: 'Zero Maintenance for Hosts',
    desc: 'We handle installation, restocking, cleaning, and remote diagnostics end to end.',
    highlight: 'Hassle-free site hosting'
  },
  {
    icon: RefreshCw,
    title: 'Curated Product Mix',
    desc: 'Healthy protein snacks, chilled beverages, or classic treats customized for your crowd.',
    highlight: 'Tailored to your location'
  }
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-[#fff7ed] to-[#fffdf9] border-y border-orange-100/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 lg:mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-[11px] sm:text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Smart Vending Features</span>
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
            Built for Convenience & Reliability
          </h2>
          <p className="mt-2.5 sm:mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
            Everything you need for a frictionless smart vending experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {features.map(({ icon: Icon, title, desc, highlight }) => (
            <div
              key={title}
              className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-orange-100/90 shadow-sm hover:shadow-xl hover:shadow-orange-500/5 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl sm:rounded-2xl bg-gray-900 text-orange-400 flex items-center justify-center mb-4 sm:mb-5 shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {desc}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-500">
                <span>{highlight}</span>
                <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}