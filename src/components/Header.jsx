'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PHONE_FULL, PHONE_TEL } from '../lib/site';

const SKIP_USES = [
  { href: '/skip-uses/rubbish-collection', label: 'Rubbish Collection' },
  { href: '/skip-uses/green-waste', label: 'Green Waste' },
  { href: '/skip-uses/household-waste', label: 'Domestic / Household Waste' },
  { href: '/skip-uses/commercial-rennovation', label: 'Builders / Renovation Waste' },
];

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/About-us', label: 'About Us' },
  { href: '/skip-sizes', label: 'Bin Sizes' },
];

function PhoneIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      className={className}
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
  );
}

function ChevronIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.08 1.04l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Header({ showHero = true }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href);

  return (
    <>
      {/* Top contact strip */}
      <div className="bg-[#022c22] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-2.5 text-sm sm:py-3.5 sm:text-base">
          <p className="flex items-center gap-2 font-semibold">
            <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-green-400" />
            <span className="hidden sm:inline">Same-day skip bin hire across Melbourne</span>
            <span className="sm:hidden">Skip bins in Melbourne, Australia</span>
          </p>
          <a
            href={PHONE_TEL}
            className="flex shrink-0 items-center gap-1.5 font-extrabold transition hover:text-green-300 sm:gap-2"
          >
            <PhoneIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            {PHONE_FULL}
          </a>
        </div>
      </div>

      {/* Navigation */}
      <nav
        className={`sticky top-0 z-40 border-b backdrop-blur transition-shadow ${
          scrolled
            ? 'border-slate-200 bg-white/95 shadow-md'
            : 'border-transparent bg-white/90'
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center gap-4 px-5 md:h-20">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Express Skip Bins home">
            <Image
              src="/logo.png"
              alt="Express Skip Bins"
              width={200}
              height={60}
              priority
              className="h-11 w-auto md:h-14"
            />
          </Link>

          <ul className="ml-auto hidden items-center gap-1 font-semibold text-slate-700 md:flex">
            <li>
              <Link
                href="/"
                className={`rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800 ${
                  isActive('/') ? 'text-green-800' : ''
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/About-us"
                className={`rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800 ${
                  isActive('/About-us') ? 'text-green-800' : ''
                }`}
              >
                About Us
              </Link>
            </li>

            <li className="group relative">
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800"
                aria-haspopup="menu"
              >
                Skip Uses
                <ChevronIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-1 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {SKIP_USES.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="block rounded-xl px-4 py-3 text-sm text-slate-700 transition hover:bg-green-50 hover:text-green-800"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </li>

            <li>
              <Link
                href="/skip-sizes"
                className={`rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800 ${
                  isActive('/skip-sizes') ? 'text-green-800' : ''
                }`}
              >
                Bin Sizes
              </Link>
            </li>
          </ul>

          <div className="ml-auto flex items-center gap-2 md:ml-4">
            <a
              href={PHONE_TEL}
              className="hidden items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 font-bold text-white shadow-sm transition hover:bg-green-700 md:inline-flex"
            >
              <PhoneIcon className="h-5 w-5" />
              Call to Book
            </a>
            <a
              href={PHONE_TEL}
              aria-label={`Call to book: ${PHONE_FULL}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white md:hidden"
            >
              <PhoneIcon className="h-5 w-5" />
            </a>
            <button
              type="button"
              aria-label={open ? 'Close navigation' : 'Open navigation'}
              aria-expanded={open}
              aria-controls="primary-mobile-menu"
              className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-slate-200 md:hidden"
              onClick={() => setOpen(!open)}
            >
              <span
                className={`block h-0.5 w-5 rounded bg-slate-900 transition-transform ${
                  open ? 'translate-y-2 rotate-45' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-5 rounded bg-slate-900 transition-opacity ${
                  open ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-5 rounded bg-slate-900 transition-transform ${
                  open ? '-translate-y-2 -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {open && (
          <div
            id="primary-mobile-menu"
            className="max-h-[75vh] overflow-y-auto border-t border-slate-200 bg-white shadow-xl md:hidden"
          >
            <ul className="space-y-1 px-4 py-3">
              {NAV_LINKS.slice(0, 2).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-semibold text-slate-900 hover:bg-green-50 hover:text-green-800"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="rounded-xl bg-slate-50 px-4 py-3">
                <p className="font-semibold text-slate-900">Skip Uses</p>
                <ul className="mt-1 space-y-0.5">
                  {SKIP_USES.map((sublink) => (
                    <li key={sublink.href}>
                      <Link
                        href={sublink.href}
                        onClick={() => setOpen(false)}
                        className="block py-2 text-slate-600 hover:text-green-700"
                      >
                        {sublink.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              {NAV_LINKS.slice(2).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-semibold text-slate-900 hover:bg-green-50 hover:text-green-800"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="border-t border-slate-100 p-4">
              <a
                href={PHONE_TEL}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-4 font-bold text-white"
              >
                <PhoneIcon className="h-5 w-5" />
                Call to book — {PHONE_FULL}
              </a>
            </div>
          </div>
        )}
      </nav>

      {showHero && (
        <section
          id="home"
          className="relative isolate flex min-h-[calc(100svh-7rem)] flex-col overflow-hidden sm:min-h-[560px] md:min-h-[600px]"
        >
          <Image
            src="/tanish3.jpg"
            alt="Express Skip Bins yard with bins ready for delivery"
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#022c22]/95 via-[#022c22]/75 to-[#022c22]/30" />

          <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-8 md:py-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm">
                <span className="tracking-tight text-amber-400" aria-hidden="true">
                  ★★★★★
                </span>
                <span>5.0 from Melbourne customers</span>
              </div>

              <h1 className="mt-4 text-[1.9rem] font-extrabold leading-[1.1] text-white sm:text-5xl md:mt-5 md:text-6xl">
                Skip bins delivered{' '}
                <span className="text-green-400">when you need them</span>
              </h1>

              <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-white/85 sm:text-lg md:mt-5">
                Same-day delivery across Melbourne. One call books your bin,   we handle
                delivery, pick-up and eco-friendly disposal.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-green-500 px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-green-950/40 transition hover:bg-green-400 active:scale-[0.98] sm:gap-3 sm:px-6 sm:py-4 sm:text-lg"
                >
                  <PhoneIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  Call {PHONE_FULL}
                </a>
                <Link
                  href="#bin-sizes"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/40 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 sm:px-6 sm:py-4 sm:text-base"
                >
                  Choose your bin size
                </Link>
              </div>

              <p className="mt-3 text-xs text-white/60 sm:mt-4 sm:text-sm">
                No forms. No waiting. Most bookings take under 2 minutes on the phone.
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 bg-black/25">
            <dl className="mx-auto grid max-w-7xl grid-cols-4 divide-x divide-white/10 px-2 text-white sm:px-5">
              {[
                ['Same-day', 'delivery available'],
                ['5.0 ★', 'Google rating'],
                ['2–12 m³', 'bins for every job'],
                ['Eco-friendly', 'waste sorting'],
              ].map(([value, label]) => (
                <div key={label} className="px-1.5 py-3 text-center sm:px-3 sm:py-4 md:py-5">
                  <dt className="text-xs font-extrabold sm:text-lg md:text-xl">{value}</dt>
                  <dd className="mt-0.5 text-[9px] uppercase leading-tight tracking-wide text-white/60 sm:text-[11px] md:text-xs">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

    </>
  );
}
