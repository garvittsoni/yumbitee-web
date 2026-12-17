import React from 'react';
import { MousePointerClick, QrCode, PackageCheck, SmilePlus, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Browse & Pick Your Snack',
    description:
      'Check chilled drinks, protein bars, chips, and packaged treats on the display and enter the item code.',
    icon: MousePointerClick,
    badge: 'Clear Display'
  },
  {
    step: '02',
    title: 'Pay Cashless in Seconds',
    description:
      'Scan the on-screen UPI / QR code or tap card/digital pay—no exact change or cash hassle.',
    icon: QrCode,
    badge: 'UPI & QR Ready'
  },
  {
    step: '03',
    title: 'Smooth & Safe Dispense',
    description:
      'Sensors verify your item drops cleanly into the pickup tray without jamming or getting stuck.',
    icon: PackageCheck,
    badge: 'Sensor Verified'
  },
  {
    step: '04',
    title: 'Enjoy & Suggest Items',
    description:
      'Grab your bite on the go, and drop your rating or favourite snack suggestion anytime below.',
    icon: SmilePlus,
    badge: '24/7 Experience'
  }
];

export default function HowToUseSection() {
  return (
    <section
      id="how-to-use"
      className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-[#fff7ed] via-[#fffdf9] to-white border-y border-orange-100/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 lg:mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-orange-700 text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
            How to Use This Machine
          </span>
          <h2 className="mt-3 sm:mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
            From Hunger to Bite in Under 30 Seconds
          </h2>
          <p className="mt-2.5 sm:mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
            Designed for effortless everyday use at campuses, offices, gyms, and high-footfall spots across Jaipur.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {steps.map(({ step, title, description, icon: Icon, badge }) => (
            <div
              key={step}
              className="group relative bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-orange-100/90 shadow-sm hover:shadow-xl hover:shadow-orange-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <span className="text-[11px] sm:text-xs font-bold tracking-widest text-orange-500 bg-orange-50 px-2.5 py-1 rounded-full shrink-0">
                    STEP {step}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                  {title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-500">
                <span>{badge}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 text-center">
          <a
            href="#locations"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-orange-600 transition-colors shadow-sm"
          >
            <span>Check Nearby Jaipur Machines</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}