import { OPENING_HOURS, PHONE_FULL, PHONE_TEL, SERVICE_AREA } from '../lib/site';

const STEPS = [
  {
    title: 'Call us',
    desc: 'Tap the number and speak to a real person — no forms, no callbacks, no waiting on hold.',
  },
  {
    title: 'Tell us what you need',
    desc: 'Your suburb or postcode, the bin size and your preferred delivery day. We confirm the exact price on the spot.',
  },
  {
    title: 'We deliver the bin',
    desc: 'We drop the bin exactly where you want it — driveway, nature strip or job site — on the day you booked.',
  },
  {
    title: 'Fill it up, then call us back',
    desc: 'Use the bin for as long as you need. Call when you’re done and we pick it up and dispose of the waste responsibly.',
  },
];

export default function CallToBook() {
  return (
    <section
      id="book"
      className="relative overflow-hidden bg-[#022c22] py-16 text-white md:py-24"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-green-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-300 ring-1 ring-white/15">
            Bookings by phone
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
            Book your skip bin in one call
          </h2>
          <p className="mt-4 max-w-xl text-lg text-white/75">
            No booking forms. Tell us your suburb, the bin size and when you need it — we
            handle the rest and confirm everything before we hang up.
          </p>

          <a
            href={PHONE_TEL}
            className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-green-500 px-6 py-5 text-xl font-extrabold text-white shadow-xl shadow-black/30 transition hover:bg-green-400 active:scale-[0.99] sm:w-auto sm:px-10"
          >
            <svg
              className="h-6 w-6"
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

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
            <span>{OPENING_HOURS}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              •
            </span>
            <span>{SERVICE_AREA}</span>
          </div>

          <div className="mt-8 rounded-2xl border border-dashed border-white/15 px-5 py-4 text-sm text-white/60">
            <span className="font-semibold text-white/85">Have ready:</span> your suburb or
            postcode, the bin size (or what you&apos;re throwing out) and your preferred
            delivery day.
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-green-300">
            How it works
          </p>
          <h3 className="mt-2 text-2xl font-extrabold text-white">
            From phone call to pick-up in four simple steps
          </h3>

          <ol className="relative mt-6 space-y-3">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="relative flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm"
              >
                <div className="flex flex-col items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-500 text-base font-extrabold text-white">
                    {i + 1}
                  </span>
                  {i < STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mt-1 hidden w-px grow bg-gradient-to-b from-green-400/60 to-transparent sm:block"
                    />
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-white">{step.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
