import React from 'react';

const reviews = [
  {
    name: 'Alex Johnson',
    source: 'Google Review',
    text: 'Express Skip Bins Melbourne never let me down. The team is professional and deliveries are always on time. Will definitely use them again.',
    rating: 5,
  },
  {
    name: 'Eliana Aliaga',
    source: 'Google Review',
    text: 'Hired a skip last month — service from booking to pickup was great. Friendly staff and a hassle-free experience. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Shane Grahovac',
    source: 'Google Review',
    text: 'My call was answered promptly and arranging a pickup was easy. Bin delivered and taken back as requested. Great company to deal with.',
    rating: 5,
  },
  {
    name: 'Sophie Turner',
    source: 'Google Review',
    text: 'Affordable rates and super quick delivery. The driver placed the bin perfectly. Will book again for our next project.',
    rating: 5,
  },
];

function StarRow({ count = 5 }) {
  return (
    <div className="flex gap-0.5 text-amber-400" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.033a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.033a1 1 0 00-1.175 0l-2.8 2.033c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
}

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700 ring-1 ring-green-200">
              Customer reviews
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              What our customers say
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200">
            <span className="text-3xl font-extrabold text-slate-900">5.0</span>
            <div>
              <StarRow />
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                Based on Google reviews
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <article
              key={r.name}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-7"
            >
              <StarRow count={r.rating} />
              <p className="mt-4 grow leading-relaxed text-slate-700">“{r.text}”</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-sm font-extrabold text-green-800">
                  {initials(r.name)}
                </span>
                <div>
                  <div className="font-bold text-slate-900">{r.name}</div>
                  <div className="text-xs text-slate-500">{r.source}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
