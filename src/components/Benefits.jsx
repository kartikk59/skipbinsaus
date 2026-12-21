import React from 'react';

const benefits = [
  {
    img: '/tanish2.jpg',
    title: 'Same-day delivery & pick-up',
    desc: 'Don’t wait around. We offer fast, same-day delivery and flexible pick-up times so your project runs on schedule.',
  },
  {
    img: '/bin4.jpg',
    title: 'Transparent, upfront pricing',
    desc: 'No hidden fees. No surprises. Just simple, straightforward pricing you confirm on the phone before we book you in.',
  },
  {
    img: '/bins3.jpg',
    title: 'Eco-friendly waste disposal',
    desc: 'We care about the environment. Your waste is sorted and recycled wherever possible, reducing landfill impact.',
  },
  {
    img: '/bins2.jpg',
    title: 'Bins for every job',
    desc: 'From small household clean-ups to large construction projects, we have skip bins in every size to suit your needs.',
  },
];

function BenefitItem({ img, title, desc }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="overflow-hidden">
        <img
          src={img}
          alt={title}
          loading="lazy"
          className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-2 p-6">
        <h3 className="text-lg font-extrabold text-slate-900 transition-colors group-hover:text-green-700 md:text-xl">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-600 md:text-base">{desc}</p>
      </div>
    </div>
  );
}

export default function Benefits() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700 ring-1 ring-green-200">
            Why choose us
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Save time. Save money.
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Local, reliable skip bin hire backed by real people on the phone.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <BenefitItem key={b.title} {...b} />
          ))}
        </div>
      </div>
    </section>
  );
}
