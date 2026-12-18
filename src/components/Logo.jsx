import React from 'react';

export default function Logo({ light = false, showTagline = false, tagline = '' }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm ${
          light ? 'bg-white/15 ring-1 ring-white/25' : 'bg-green-900'
        }`}
      >
        <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden="true">
          <path
            d="M38 10C23 10 13 19 13 33c0 2 .3 3.7.7 5.2C23.5 36.7 35 27.5 38 10z"
            fill="#4ade80"
          />
          <path
            d="M14 37c4.5-8 11-14.5 19.5-19.5"
            stroke="#ffffff"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M34 31.5c0 4-3.1 7.2-7 7.2s-7-3.2-7-7.2c0-3.4 4.5-8.5 7-11 2.5 2.5 7 7.6 7 11z"
            fill="#bbf7d0"
            fillOpacity="0.92"
          />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block text-lg font-extrabold tracking-tight ${
            light ? 'text-white' : 'text-green-950'
          }`}
        >
          Agri<span className={light ? 'text-green-300' : 'text-green-600'}>Care</span>
        </span>
        {showTagline && tagline ? (
          <span
            className={`block text-[11px] font-medium ${
              light ? 'text-green-100/90' : 'text-green-700'
            }`}
          >
            {tagline}
          </span>
        ) : null}
      </div>
    </div>
  );
}
