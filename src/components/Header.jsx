'use client';
import React, { useState, useRef } from 'react';

const skipLinks = [
  { href: '/skip-uses/rubbish-collection', label: 'Rubbish Collection', desc: 'General household & office waste' },
  { href: '/skip-uses/green-waste', label: 'Green Waste', desc: 'Garden clippings, branches & leaves' },
  { href: '/skip-uses/household-waste', label: 'Domestic / Household Waste', desc: 'Clean-ups, moves & decluttering' },
  { href: '/skip-uses/commercial-rennovation', label: 'Builders / Renovation Waste', desc: 'Construction & demolition debris' },
];

function Header({ showHero = true }) {
  const [open, setOpen] = useState(false);
  const [skipOpen, setSkipOpen] = useState(false);
  const skipCloseTimer = useRef(null);

  function openSkipMenu() {
    if (skipCloseTimer.current) clearTimeout(skipCloseTimer.current);
    setSkipOpen(true);
  }

  function scheduleCloseSkipMenu() {
    if (skipCloseTimer.current) clearTimeout(skipCloseTimer.current);
    skipCloseTimer.current = setTimeout(() => setSkipOpen(false), 180);
  }

  return (
    <header className="relative">
      {/* Announcement bar */}
      <div className="bg-ink text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-5 py-2.5 flex items-center justify-center sm:justify-between gap-4">
          <p className="flex items-center gap-2 text-center">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-light opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-light" />
            </span>
            <span className="text-white/85">
              Same-day skip hire across Melbourne — <span className="text-brand-light font-semibold">book before 12pm</span>
            </span>
          </p>
          <a href="tel:+61405838119" className="hidden sm:inline-flex items-center gap-2 font-semibold text-brand-light hover:text-white transition">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293a.75.75 0 01-.9.272 12.035 12.035 0 01-5.69-5.69.75.75 0 01.272-.9l1.293-.97c.363-.271.527-.734.417-1.173L8.35 3.85A1.125 1.125 0 007.26 3H5.886A2.25 2.25 0 003.636 5.25" />
            </svg>
            0405 838 119
          </a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-cream/85 backdrop-blur-xl border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-5 h-[72px] flex items-center justify-between gap-6">
          <a href="/" className="flex items-center shrink-0" aria-label="Express Skip Bins home">
            <img src="/logo.png" alt="Express Skip Bins logo" className="h-11 w-auto" />
          </a>

          <ul className="hidden lg:flex items-center gap-1 text-[15px] font-semibold text-ink/80">
            <li>
              <a className="px-4 py-2 rounded-full hover:bg-ink/5 hover:text-forest transition" href="/">Home</a>
            </li>
            <li>
              <a className="px-4 py-2 rounded-full hover:bg-ink/5 hover:text-forest transition" href="/About-us">About Us</a>
            </li>
            <li className="relative" onMouseEnter={openSkipMenu} onMouseLeave={scheduleCloseSkipMenu}>
              <button
                type="button"
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full hover:bg-ink/5 hover:text-forest transition"
                onFocus={openSkipMenu}
                onBlur={scheduleCloseSkipMenu}
                aria-haspopup="menu"
                aria-expanded={skipOpen}
              >
                Skip Uses
                <svg viewBox="0 0 20 20" fill="currentColor" className={`h-4 w-4 transition-transform ${skipOpen ? 'rotate-180' : ''}`}>
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.08 1.04l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
              </button>

              {skipOpen && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px]"
                  onMouseEnter={openSkipMenu}
                  onMouseLeave={scheduleCloseSkipMenu}
                >
                  <div className="rounded-2xl border border-ink/10 bg-white shadow-2xl shadow-ink/10 p-2">
                    {skipLinks.map((l) => (
                      <a key={l.href} href={l.href} className="group flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-cream transition">
                        <span className="mt-1 h-2 w-2 rounded-full bg-brand shrink-0 group-hover:scale-125 transition" />
                        <span>
                          <span className="block text-sm font-bold text-ink">{l.label}</span>
                          <span className="block text-xs text-ink/55 font-medium">{l.desc}</span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </li>
            <li>
              <a className="px-4 py-2 rounded-full hover:bg-ink/5 hover:text-forest transition" href="/skip-sizes">Skip Sizes</a>
            </li>
            <li>
              <a className="px-4 py-2 rounded-full hover:bg-ink/5 hover:text-forest transition" href="/book-a-bin">Book a Bin</a>
            </li>
          </ul>

          <div className="flex items-center gap-2.5">
            <a href="tel:+61405838119" className="hidden md:inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-sm font-bold text-ink hover:border-forest hover:text-forest transition">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293a.75.75 0 01-.9.272 12.035 12.035 0 01-5.69-5.69.75.75 0 01.272-.9l1.293-.97c.363-.271.527-.734.417-1.173L8.35 3.85A1.125 1.125 0 007.26 3H5.886A2.25 2.25 0 003.636 5.25" />
              </svg>
              Call us
            </a>
            <a href="#book" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-forest/25 hover:bg-moss hover:-translate-y-0.5 transition">
              Book a Bin
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
              </svg>
            </a>

            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={open}
              aria-controls="primary-mobile-menu"
              className="lg:hidden inline-flex flex-col justify-center items-center gap-[5px] h-11 w-11 rounded-full border border-ink/15"
              onClick={() => setOpen(!open)}
            >
              <span className={`h-0.5 w-5 bg-ink rounded transition ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`h-0.5 w-5 bg-ink rounded transition ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-5 bg-ink rounded transition ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>

        {open && (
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
          </div>
        )}
      </nav>

      {showHero && (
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
              </div>
            </div>
          </div>
        </section>
      )}
    </header>
  );
}

export default Header;
