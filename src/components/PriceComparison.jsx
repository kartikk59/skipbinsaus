'use client';

import { useState } from 'react';
import { PHONE_TEL } from '../lib/site';

// Indicative starting prices (AUD, incl. delivery, pick-up and tip fees).
// Update these numbers here — the whole section recalculates automatically.
const PRICES = [
  { size: 2, name: 'Mini', express: 229, typical: 289 },
  { size: 3, name: 'Small', express: 279, typical: 359 },
  { size: 4, name: 'Medium', express: 329, typical: 419 },
  { size: 6, name: 'Large', express: 419, typical: 529 },
  { size: 8, name: 'Extra large', express: 509, typical: 639 },
  { size: 10, name: 'Industrial', express: 589, typical: 749 },
];

const REASONS = [
  {
    title: 'No middlemen',
    desc: 'You call us directly — not a lead broker who adds margin and passes your job to the highest bidder.',
  },
  {
    title: 'We recycle more',
    desc: 'Green waste, rubble and timber are sorted and diverted from landfill, which keeps tip fees down and we pass that saving on.',
  },
  {
    title: 'Local fleet, shorter trips',
    desc: 'Our own trucks work Melbourne suburbs every day, so delivery is faster and cheaper than a depot on the other side of town.',
  },
];

const EXPRESS_INCLUDED = [
  'Exact quote on the phone',
  'Delivery & pick-up included',
  'Tip and disposal fees included',
  'Same-day delivery where possible',
  'Eco-friendly waste sorting',
  'No hidden fees, ever',
];

export default function PriceComparison() {
  const [idx, setIdx] = useState(2);
  const p = PRICES[idx];
  const max = Math.max(...PRICES.map((item) => item.typical));
  const saving = p.typical - p.express;
  const percent = Math.round((saving / p.typical) * 100);

  return (
    <section id="pricing" className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700 ring-1 ring-green-200">
            Honest pricing
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Cheaper skip bins, <span className="text-green-600">without cutting corners</span>
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Compare our starting prices with typical Melbourne skip hire. Same bins, same
            service, less on your bill.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
          {/* Interactive comparison */}
          <div className="relative overflow-hidden rounded-3xl bg-[#022c22] p-6 text-white shadow-lg md:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-green-500/20 blur-3xl" />

            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-wider text-green-300">
                Compare by bin size
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {PRICES.map((item, i) => (
                  <button
                    key={item.size}
                    type="button"
                    onClick={() => setIdx(i)}
                    aria-pressed={i === idx}
                    className={`rounded-xl border px-2 py-2.5 text-center transition ${
                      i === idx
                        ? 'border-green-400 bg-green-400 font-extrabold text-[#022c22]'
                        : 'border-white/15 bg-white/5 text-white/80 hover:border-green-300/60 hover:bg-white/10'
                    }`}
                  >
                    <span className="block text-base leading-none">{item.size} m³</span>
                    <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wide opacity-70">
                      {item.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-8 space-y-6">
                {/* Express */}
                <div>
                  <div className="mb-2 flex items-end justify-between gap-3">
                    <span className="text-sm font-bold text-white">Express Skip Bins</span>
                    <span className="text-2xl font-extrabold text-green-400">
                      from ${p.express}
                    </span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-300 transition-[width] duration-700 ease-out"
                      style={{ width: `${(p.express / max) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Typical competitor */}
                <div>
                  <div className="mb-2 flex items-end justify-between gap-3">
                    <span className="text-sm font-medium text-white/70">
                      Typical Melbourne skip hire
                    </span>
                    <span className="text-2xl font-extrabold text-white/80">
                      from ${p.typical}
                    </span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-white/35 transition-[width] duration-700 ease-out"
                      style={{ width: `${(p.typical / max) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 rounded-2xl border border-green-400/30 bg-green-400/10 px-4 py-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-400 text-lg font-extrabold text-[#022c22]">
                  ↓
                </span>
                <div>
                  <p className="text-lg font-extrabold text-white">
                    You save about ${saving}{' '}
                    <span className="text-green-400">({percent}%)</span>
                  </p>
                  <p className="text-xs text-white/60">
                    on a {p.size} m³ {p.name.toLowerCase()} bin
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-white/45">
                Indicative starting prices including delivery, pick-up and tip fees. Competitor
                figures are typical market rates — call us for an exact quote for your suburb
                and waste type.
              </p>
            </div>
          </div>

          {/* Why we're cheaper + comparison */}
          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
              <h3 className="text-lg font-extrabold text-slate-900">
                Why we can charge less
              </h3>
              <ul className="mt-4 space-y-4">
                {REASONS.map((r, i) => (
                  <li key={r.title} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-extrabold text-green-800">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-slate-900">{r.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{r.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl border border-green-200 bg-green-50/70 p-5">
                <p className="text-sm font-extrabold text-green-900">With Express</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {EXPRESS_INCLUDED.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-600 text-[10px] font-black text-white">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
            </div>

            <a
              href={PHONE_TEL}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-green-600 px-5 py-4 font-bold text-white shadow-sm transition hover:bg-green-700 active:scale-[0.99]"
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
              Call for your exact price
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
