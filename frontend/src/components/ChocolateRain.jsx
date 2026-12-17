import React, { useEffect, useState } from 'react';

const BITES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 4.1 + (i % 3) * 1.4) % 94}%`,
  size: 56 + (i % 4) * 14, // 56px se 98px tak bite pieces
  duration: `${2.1 + (i % 4) * 0.55}s`,
  delay: `${(i % 7) * 0.25}s`,
  startRot: `${(i % 2 === 0 ? -1 : 1) * (8 + (i % 5) * 4)}deg`,
  endRot: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 6)}deg`,
}));

export default function ChocolateRain() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 4200);
    const removeTimer = setTimeout(() => setVisible(false), 8000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 pointer-events-none overflow-hidden transition-opacity duration-700 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {BITES.map((bite) => (
        <div
          key={bite.id}
          style={{
            left: bite.left,
            width: `${bite.size}px`,
            height: `${bite.size}px`,
            '--fall-duration': bite.duration,
            '--fall-delay': bite.delay,
            '--start-rot': bite.startRot,
            '--end-rot': bite.endRot,
          }}
          className="absolute -top-28 animate-bite-rain select-none"
        >
          {/* Chocolate Bite Piece */}
          <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#5a2b14] via-[#3c1a0a] to-[#230d04] border border-[#7a3e20]/60 shadow-[0_10px_22px_rgba(0,0,0,0.45),inset_0_2px_4px_rgba(255,215,170,0.25)] flex items-center justify-center p-1.5">
            {/* Inner raised chocolate bite tile */}
            <div className="w-full h-full rounded-xl bg-gradient-to-tl from-[#2c1206] via-[#4a220f] to-[#653118] border border-white/10 flex flex-col items-center justify-center text-center shadow-inner">
              {/* Top-left bite indentation effect */}
              <span className="w-3 h-3 rounded-full bg-[#faf7f2]/15 absolute -top-1 -right-1" />
              <span className="text-[9px] sm:text-[10px] font-extrabold italic tracking-tight text-[#f6d7a7] drop-shadow leading-none">
                Dairy
              </span>
              <span className="text-[9px] sm:text-[10px] font-extrabold italic tracking-tight text-[#f6d7a7] drop-shadow leading-none mt-0.5">
                Milk
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}