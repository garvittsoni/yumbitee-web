import React from 'react';

const SNACK_ITEMS = [
  {
    src: '/chocolate1.png',
    alt: 'Chocolate Snack',
    className: 'top-24 left-[6%] w-12 sm:w-16 opacity-80',
    duration: '6.5s',
    delay: '0s',
  },
  {
    src: '/chips.png',
    alt: 'Chips Packet',
    className: 'top-44 right-[8%] w-14 sm:w-20 opacity-75',
    duration: '7.5s',
    delay: '1.2s',
  },
  {
    src: '/chocolate.png',
    alt: 'Chocolate Snack',
    className: 'top-[52%] left-[4%] w-11 sm:w-14 opacity-70',
    duration: '8s',
    delay: '0.7s',
  },
  {
    src: '/chips.png',
    alt: 'Chips Packet',
    className: 'top-[68%] right-[6%] w-12 sm:w-16 opacity-75',
    duration: '6.8s',
    delay: '2s',
  },
  {
    src: '/chocolate1.png',
    alt: 'Chocolate Snack',
    className: 'bottom-20 left-[12%] w-12 sm:w-16 opacity-70',
    duration: '7.2s',
    delay: '1.6s',
  },
];

export default function FloatingSnacks() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden select-none"
    >
      {SNACK_ITEMS.map((item, idx) => (
        <img
          key={idx}
          src={item.src}
          alt={item.alt}
          style={{
            '--duration': item.duration,
            '--delay': item.delay,
          }}
          className={`absolute object-contain drop-shadow-md animate-float-snack ${item.className}`}
        />
      ))}
    </div>
  );
}