import React from 'react';
import { PHONE_TEL } from '../lib/site';

const services = [
  {
    title: 'Residential skip bin hire',
    desc: 'Perfect for spring cleaning, moving house, or getting rid of garden waste. We deliver bins right to your driveway so you can clear out clutter with ease.',
    img: '/tanish4.jpg',
  },
  {
    title: 'Construction & renovation bins',
    desc: 'Heavy-duty bins built for concrete, bricks, timber, and rubble. Keep your job site clean and safe with same-day delivery and flexible pick-up schedules.',
    img: '/tanish3.jpg',
  },
  {
    title: 'Commercial skip bin hire',
    desc: 'From office cleanouts to ongoing waste management, we provide reliable skip bins for businesses of all sizes — no contracts, no hassle.',
    img: '/s3.jpg',
  },
  {
    title: 'Green waste removal',
    desc: 'We don’t just dump — we recycle. Our team ensures that as much of your waste as possible is diverted from landfill, keeping costs down and helping the environment.',
    img: '/s4.jpg',
  },
];

function ServiceCard({ title, desc, img }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        <img
          src={img}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-slate-900/5 to-transparent" />
      </div>
      <div className="flex grow flex-col p-6">
        <h3 className="text-xl font-extrabold text-slate-900 md:text-2xl">{title}</h3>
        <p className="mt-3 grow leading-relaxed text-slate-600">{desc}</p>
        <a
          href={PHONE_TEL}
          className="mt-6 inline-flex items-center gap-2 font-bold text-green-700 transition group-hover:gap-3 hover:text-green-800"
        >
          Call to book this bin
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
              clipRule="evenodd"
            />
          </svg>
        </a>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700 ring-1 ring-green-200">
            What we do
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Skip bins for every kind of job
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Affordable, fast and reliable skip bin solutions for every project.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
