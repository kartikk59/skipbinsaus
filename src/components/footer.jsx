import React from 'react';
import Link from 'next/link';
import {
  OPENING_HOURS,
  PHONE_FULL,
  PHONE_TEL,
  SERVICE_AREA,
} from '../lib/site';

const SKIP_USES = [
  { href: '/skip-uses/rubbish-collection', label: 'Rubbish Collection' },
  { href: '/skip-uses/green-waste', label: 'Green Waste' },
  { href: '/skip-uses/household-waste', label: 'Domestic / Household Waste' },
  { href: '/skip-uses/commercial-rennovation', label: 'Builders / Renovation Waste' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative rounded-t-3xl bg-[#022c22] pb-8 pt-16 text-green-50/80">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <p className="text-xl font-extrabold tracking-tight text-white">
            Express <span className="text-green-400">Skip Bins</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            Fast, affordable skip bin hire for homes, builders and businesses across
            Melbourne.
          </p>
          <a
            href={PHONE_TEL}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-500 px-4 py-3 font-bold text-white transition hover:bg-green-400"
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
            {PHONE_FULL}
          </a>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/About-us" className="transition hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/skip-sizes" className="transition hover:text-white">
                Bin Sizes
              </Link>
            </li>
            <li>
              <Link href="/book-a-bin" className="transition hover:text-white">
                Book a Bin
              </Link>
            </li>
          </ul>
        </div>

        {/* Skip uses */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Skip Uses
          </h3>
          <ul className="space-y-2.5 text-sm">
            {SKIP_USES.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href={PHONE_TEL} className="font-semibold text-white transition hover:text-green-300">
                {PHONE_FULL}
              </a>
            </li>
            <li>{OPENING_HOURS}</li>
            <li>{SERVICE_AREA}</li>
            <li className="text-white/60">Bookings by phone only</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 px-6 pt-6 text-center text-sm text-white/50 md:flex-row md:text-left">
        <p>© {year} Express Bin Services PTY LTD Australia.</p>
        <p>All rights reserved.</p>
      </div>
    </footer>
  );
}
