'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { PHONE_TEL } from '../lib/site';

const SIZES = [
  {
    size: 2,
    name: 'Mini',
    bins: 8,
    dims: '1.8 × 1.2 × 0.9 m',
    bestFor: 'Small clean-ups, garden tidy-ups and single-room jobs.',
  },
  {
    size: 3,
    name: 'Small',
    bins: 12,
    dims: '2.0 × 1.5 × 1.0 m',
    bestFor: 'Kitchen or bathroom strip-outs and small landscaping.',
  },
  {
    size: 4,
    name: 'Medium',
    bins: 16,
    dims: '2.4 × 1.6 × 1.1 m',
    bestFor: 'Garage clear-outs and DIY renovations.',
  },
  {
    size: 6,
    name: 'Large',
    bins: 25,
    dims: '3.0 × 1.8 × 1.2 m',
    bestFor: 'Big renovations and bulky household waste.',
  },
  {
    size: 8,
    name: 'Extra large',
    bins: 33,
    dims: '3.6 × 1.9 × 1.3 m',
    bestFor: 'Major renovations and commercial clean-outs.',
  },
  {
    size: 10,
    name: 'Industrial',
    bins: 41,
    dims: '4.2 × 2.0 × 1.4 m',
    bestFor: 'Construction sites, demolition and large clear-outs.',
  },
];

const WASTE = [
  { id: 'general', label: 'General', from: '#94a3b8', to: '#475569' },
  { id: 'green', label: 'Green waste', from: '#4ade80', to: '#15803d' },
  { id: 'builders', label: 'Builders rubble', from: '#fbbf24', to: '#92400e' },
  { id: 'household', label: 'Household', from: '#38bdf8', to: '#075985' },
];

const BODY = 'M56 92 H364 L326 212 H94 Z';
const RIBS = [
  [133, 152],
  [210, 210],
  [287, 268],
];

export default function InteractiveBins() {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const clipId = `bin-clip-${uid}`;
  const gradId = `bin-fill-${uid}`;

  const [sizeIdx, setSizeIdx] = useState(2);
  const [fill, setFill] = useState(55);
  const [wasteId, setWasteId] = useState('general');

  const bin = SIZES[sizeIdx];
  const waste = WASTE.find((w) => w.id === wasteId) ?? WASTE[0];
  const offset = ((100 - fill) / 100) * 130;
  const scale = 0.8 + sizeIdx * 0.05;
  const suggested = fill > 88 && sizeIdx < SIZES.length - 1 ? SIZES[sizeIdx + 1] : null;

  return (
    <section id="bin-sizes" className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700 ring-1 ring-green-200">
            Pick your bin
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            See the size before you book
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Tap a bin size, drag the fill level and see what fits. Then call us — we&apos;ll
            confirm the right bin for your load in one call.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
          {/* Visual */}
          <div className="relative overflow-hidden rounded-3xl border border-green-100 bg-gradient-to-b from-green-50 via-white to-emerald-50 p-5 shadow-sm sm:p-8">
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-70"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #bbf7d0 1px, transparent 1px), linear-gradient(to bottom, #bbf7d0 1px, transparent 1px)',
                backgroundSize: '38px 38px',
                maskImage: 'linear-gradient(to top, black, transparent)',
                WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
              }}
            />

            <div className="relative flex items-center justify-between">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-green-800 shadow-sm ring-1 ring-green-200">
                ≈ {bin.bins} × 240 L wheelie bins
              </span>
              <span className="rounded-full bg-[#022c22] px-3 py-1 text-xs font-bold text-white shadow-sm">
                {bin.size} m³ · {bin.name}
              </span>
            </div>

            <svg
              viewBox="0 0 420 260"
              className="relative z-10 mx-auto mt-2 w-full max-w-[520px]"
              role="img"
              aria-label={`Illustration of a ${bin.size} cubic metre skip bin, ${fill} percent full of ${waste.label}`}
            >
              <defs>
                <clipPath id={clipId}>
                  <path d={BODY} />
                </clipPath>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={waste.from} />
                  <stop offset="100%" stopColor={waste.to} />
                </linearGradient>
              </defs>

              <g
                className="transition-transform duration-500 ease-out"
                style={{ transform: `scale(${scale})`, transformOrigin: '210px 222px' }}
              >
                <ellipse cx="210" cy="228" rx="142" ry="9" fill="#0f172a" opacity="0.08" />

                {/* skids */}
                <rect x="98" y="206" width="48" height="16" rx="4" fill="#334155" />
                <rect x="274" y="206" width="48" height="16" rx="4" fill="#334155" />

                {/* bin interior */}
                <path d={BODY} fill="#eef2f6" />

                {/* waste */}
                <g clipPath={`url(#${clipId})`}>
                  <g
                    className="transition-transform duration-700 ease-out"
                    style={{ transform: `translateY(${offset}px)` }}
                  >
                    <path
                      d="M40 92 q42.5 -7 85 0 t85 0 t85 0 t85 0 V212 H40 Z"
                      fill={`url(#${gradId})`}
                    />
                    <path
                      d="M40 92 q42.5 -7 85 0 t85 0 t85 0 t85 0"
                      fill="none"
                      stroke="#ffffff"
                      strokeOpacity="0.45"
                      strokeWidth="3"
                    />
                    <circle cx="150" cy="188" r="9" fill="#0f172a" opacity="0.15" />
                    <circle cx="205" cy="176" r="6" fill="#0f172a" opacity="0.12" />
                    <circle cx="262" cy="194" r="11" fill="#0f172a" opacity="0.14" />
                    <rect
                      x="168"
                      y="198"
                      width="30"
                      height="9"
                      rx="2"
                      fill="#0f172a"
                      opacity="0.12"
                    />
                  </g>
                </g>

                {/* ribs */}
                {RIBS.map(([xt, xb]) => (
                  <line
                    key={xt}
                    x1={xt}
                    y1="92"
                    x2={xb}
                    y2="212"
                    stroke="#0f172a"
                    strokeOpacity="0.18"
                    strokeWidth="3"
                  />
                ))}

                {/* outline */}
                <path
                  d={BODY}
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />

                {/* lifting lugs + rail */}
                <rect x="120" y="66" width="18" height="12" rx="3" fill="#64748b" />
                <rect x="282" y="66" width="18" height="12" rx="3" fill="#64748b" />
                <rect
                  x="46"
                  y="76"
                  width="328"
                  height="18"
                  rx="9"
                  fill="#94a3b8"
                  stroke="#0f172a"
                  strokeWidth="3"
                />
                <rect x="54" y="80" width="312" height="4" rx="2" fill="#cbd5e1" />
              </g>
            </svg>

            <div className="relative z-10 mt-2 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-white/90 px-2 py-3 shadow-sm ring-1 ring-green-100">
                <p className="text-lg font-extrabold text-slate-900">{bin.size} m³</p>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Capacity
                </p>
              </div>
              <div className="rounded-2xl bg-white/90 px-2 py-3 shadow-sm ring-1 ring-green-100">
                <p className="text-lg font-extrabold text-slate-900">{bin.bins}</p>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Wheelie bins
                </p>
              </div>
              <div className="rounded-2xl bg-white/90 px-2 py-3 shadow-sm ring-1 ring-green-100">
                <p className="text-lg font-extrabold text-slate-900">{fill}%</p>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Filled
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Bin size
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3">
              {SIZES.map((s, i) => (
                <button
                  key={s.size}
                  type="button"
                  onClick={() => setSizeIdx(i)}
                  aria-pressed={i === sizeIdx}
                  className={`rounded-xl border-2 px-2 py-3 text-center transition ${
                    i === sizeIdx
                      ? 'border-green-600 bg-green-50 text-green-900 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-green-300 hover:bg-green-50/50'
                  }`}
                >
                  <span className="block text-lg font-extrabold leading-none">{s.size}</span>
                  <span className="mt-1 block text-[11px] font-semibold opacity-70">
                    m³
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="fill-level"
                  className="text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  How full will it be?
                </label>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                  {fill}%
                </span>
              </div>
              <input
                id="fill-level"
                type="range"
                min="0"
                max="100"
                step="5"
                value={fill}
                onChange={(e) => setFill(Number(e.target.value))}
                className="mt-3 w-full cursor-pointer accent-green-600"
              />
              <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-400">
                <span>Half load</span>
                <span>Full load</span>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                What are you throwing away?
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {WASTE.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWasteId(w.id)}
                    aria-pressed={w.id === wasteId}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition ${
                      w.id === wasteId
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: w.from }}
                    />
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/70">
              <p className="text-sm font-bold text-slate-900">
                {bin.name} bin · {bin.dims}
              </p>
              <p className="mt-1 text-sm text-slate-600">{bin.bestFor}</p>
            </div>

            {suggested && (
              <p className="mt-3 rounded-2xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900 ring-1 ring-amber-200">
                That&apos;s a tight fit — a {suggested.size} m³ bin gives you room to spare.
              </p>
            )}

            <a
              href={PHONE_TEL}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-4 font-bold text-white shadow-sm transition hover:bg-green-700 active:scale-[0.99]"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call to book {bin.size} m³
            </a>
            <Link
              href="/skip-sizes"
              className="mt-3 block text-center text-sm font-semibold text-slate-500 underline-offset-4 hover:text-green-700 hover:underline"
            >
              See the full size guide
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
