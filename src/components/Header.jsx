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
z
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
<<<<<<< HEAD
              className="lg:hidden inline-flex flex-col justify-center items-center gap-[5px] h-11 w-11 rounded-full border border-ink/15"
              onClick={() => setOpen(!open)}
            >
              <span className={`h-0.5 w-5 bg-ink rounded transition ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`h-0.5 w-5 bg-ink rounded transition ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-5 bg-ink rounded transition ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
=======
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
>>>>>>> 18c971eb57d0760630a688eec892ace9e7eba233
            </button>
          </div>
        </div>

        {open && (
<<<<<<< HEAD
          <div id="primary-mobile-menu" className="lg:hidden border-t border-ink/10 bg-white shadow-xl max-h-[80vh] overflow-y-auto">
            <ul className="px-5 py-4 space-y-1">
              {[
                { href: '/', label: 'Home' },
                { href: '/About-us', label: 'About Us' },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="block rounded-xl px-4 py-3 font-bold text-ink hover:bg-cream" onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <p className="px-4 pb-1 text-xs font-bold uppercase tracking-widest text-ink/45">Skip Uses</p>
                {skipLinks.map((sublink) => (
                  <a key={sublink.href} href={sublink.href} className="block rounded-xl px-4 py-2.5 font-semibold text-ink/80 hover:bg-cream" onClick={() => setOpen(false)}>
                    {sublink.label}
                  </a>
                ))}
              </li>
              {[
                { href: '/skip-sizes', label: 'Skip Sizes' },
                { href: '/book-a-bin', label: 'Book a Bin' },
              ].map((item) => (
                <li key={item.href} className="pt-1">
                  <a href={item.href} className="block rounded-xl px-4 py-3 font-bold text-ink hover:bg-cream" onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a href="tel:+61405838119" className="flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3.5 font-bold text-white">
                  Call 0405 838 119
                </a>
              </li>
            </ul>
=======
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
>>>>>>> 18c971eb57d0760630a688eec892ace9e7eba233
          </div>
        )}
      </nav>

      {showHero && (
<<<<<<< HEAD
        <section id="home" className="relative px-3 sm:px-4 pt-3 sm:pt-4">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink">
            <img
              src="/tanish3.jpg"
              alt="Green skip bins ready for delivery in Melbourne"
              className="absolute inset-0 -z-20 h-full w-full object-cover object-center scale-105"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/40" />
            <div className="absolute -top-24 -left-24 -z-10 h-96 w-96 rounded-full bg-brand/25 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 -z-10 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
            <div className="absolute inset-0 -z-10 bg-grid opacity-60" />

            <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-16 pb-14 md:pt-24 md:pb-20 grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="animate-rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 backdrop-blur px-4 py-1.5 text-xs sm:text-sm font-semibold text-white/90">
                  <span className="flex items-center gap-0.5 text-brand-light" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                        <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
                      </svg>
                    ))}
                  </span>
                  Rated 4.9/5 by 2,000+ Melbourne households
                </div>

                <h1 className="animate-rise mt-6 text-white text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.4rem] font-extrabold tracking-tight">
                  Skip bins,
                  <span className="block text-brand-light">delivered fast.</span>
                  <span className="block text-white/95">Waste gone, stress-free.</span>
                </h1>

                <p className="animate-rise mt-6 text-white/75 text-lg sm:text-xl max-w-xl leading-relaxed">
                  Melbourne&apos;s quick and easy waste solution. Transparent pricing, same-day delivery and eco-friendly disposal — for homes, renovators and businesses.
                </p>

                <div className="animate-rise mt-8 flex flex-col sm:flex-row gap-3">
                  <a href="#book" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-extrabold text-ink shadow-xl shadow-brand/25 hover:bg-brand-light hover:-translate-y-0.5 transition">
                    Get an instant quote
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                      <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                    </svg>
                  </a>
                  <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur px-7 py-4 text-base font-bold text-white hover:bg-white/20 transition">
                    Explore skip uses
                  </a>
                </div>

                <ul className="animate-rise mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-white/80">
                  {['Same-day delivery', '2m³ – 12m³ bins', 'No hidden fees', 'Eco-friendly disposal'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-brand/25 text-brand-light">
                        <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                          <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Floating glass stat card */}
              <div className="lg:col-span-5 lg:justify-self-end w-full max-w-sm">
                <div className="animate-float rounded-[1.75rem] border border-white/15 bg-white/10 backdrop-blur-xl p-6 shadow-2xl shadow-black/30">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold uppercase tracking-widest text-brand-light">Why Express</p>
                    <span className="rounded-full bg-brand px-3 py-1 text-xs font-extrabold text-ink">Open today</span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[
                      { value: '4.9★', label: 'Customer rating' },
                      { value: '2,000+', label: 'Bins delivered' },
                      { value: '7 Days', label: 'Standard hire' },
                      { value: '100%', label: 'Upfront pricing' },
                    ].map((s) => (
                      <div key={s.label} className="rounded-2xl bg-white/10 border border-white/10 p-4">
                        <p className="text-2xl font-extrabold text-white">{s.value}</p>
                        <p className="mt-1 text-xs font-medium text-white/65">{s.label}</p>
                      </div>
                    ))}
                  </div>
                  <a href="tel:+61405838119" className="mt-5 flex items-center justify-between rounded-2xl bg-brand px-5 py-4 text-ink hover:bg-brand-light transition">
                    <span>
                      <span className="block text-[11px] font-bold uppercase tracking-widest text-ink/60">Talk to a real person</span>
                      <span className="block text-lg font-extrabold">0405 838 119</span>
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-brand-light">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293a.75.75 0 01-.9.272 12.035 12.035 0 01-5.69-5.69.75.75 0 01.272-.9l1.293-.97c.363-.271.527-.734.417-1.173L8.35 3.85A1.125 1.125 0 007.26 3H5.886A2.25 2.25 0 003.636 5.25" />
                      </svg>
                    </span>
                  </a>
                </div>
=======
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
>>>>>>> 18c971eb57d0760630a688eec892ace9e7eba233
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
<<<<<<< HEAD
    </header>
  );
}

export default Header;
=======

    </>
  );
}
>>>>>>> 18c971eb57d0760630a688eec892ace9e7eba233
