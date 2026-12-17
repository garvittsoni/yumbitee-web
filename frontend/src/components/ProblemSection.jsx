import React from 'react';
import { Clock, AlertCircle, Wallet, Sparkles } from 'lucide-react';

const problems = [
  {
    icon: Clock,
    title: 'Late-Night Hunger Gaps',
    desc: 'Cafeterias and nearby shops close early, leaving night-shift teams, students, and gym-goers without fresh options.',
    impact: 'Captures off-hours & late-shift demand'
  },
  {
    icon: AlertCircle,
    title: 'Stale Stock & Breakdowns',
    desc: 'Traditional vending machines frequently jam, run out of popular items, and lack real-time tracking.',
    impact: 'Prevents stockouts & host complaints'
  },
  {
    icon: Wallet,
    title: 'Cash-Only Friction',
    desc: 'Nobody carries exact change anymore. Slow coin slots cost sales and frustrate users.',
    impact: 'Faster queues with instant UPI & QR'
  }
];

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="py-12 sm:py-16 lg:py-24 bg-[#fffdf9] border-t border-orange-100/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 lg:mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-[11px] sm:text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Why Yumbitee</span>
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
            Why Traditional Snacking Falls Short
          </h2>
          <p className="mt-2.5 sm:mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
            Offices, hostels, and fitness centers deserve reliable, modern refreshment solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {problems.map(({ icon: Icon, title, desc, impact }) => (
            <div
              key={title}
              className="p-5 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-amber-200/70 bg-white shadow-sm hover:shadow-xl hover:shadow-orange-500/5 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4 sm:mb-5">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                  {title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {desc}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-orange-100/80 flex items-center gap-2 text-xs font-semibold text-orange-700">
                <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                <span>{impact}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}