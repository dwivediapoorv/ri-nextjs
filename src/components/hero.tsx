import { BOOK, PRICE, platforms, stats } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-16 md:grid-cols-[1.1fr_1fr] md:pt-24">
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Growth made simple for <span className="text-lime">Shopify</span> brands.
          </h1>
          <p className="mt-6 text-lg font-bold">
            A full growth team. {PRICE} a month. No contracts.
          </p>
          <p className="mt-2 max-w-md text-sage">
            Store, SEO, ads and tracking from one team, for one flat price. You own everything we build.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a href={BOOK} className="btn btn-lime">Book a call</a>
            <a href="#services" className="btn-ghost text-sm font-semibold">See what’s included</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md" aria-hidden>
          <div className="card overflow-hidden p-5">
            <div className="flex items-center justify-between text-xs text-sage">
              <span>Store overview</span>
              <span>Last 30 days</span>
            </div>
            <p className="mt-3 font-sans text-4xl font-extrabold">$ 48,230</p>
            <p className="text-xs text-lime">▲ 38% vs previous period</p>
            <svg viewBox="0 0 300 90" className="mt-4 w-full">
              <defs>
                <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#c9f53b" stopOpacity=".35" />
                  <stop offset="1" stopColor="#c9f53b" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 78 L40 70 L80 72 L120 52 L160 56 L200 34 L240 28 L300 8 L300 90 L0 90Z" fill="url(#g)" />
              <path d="M0 78 L40 70 L80 72 L120 52 L160 56 L200 34 L240 28 L300 8" fill="none" stroke="#c9f53b" strokeWidth="2.5" />
            </svg>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
              {[["Orders", "1,284"], ["Conv. rate", "3.4%"], ["ROAS", "4.1x"]].map(([a, b]) => (
                <div key={a} className="rounded-lg bg-moss p-3">
                  <p className="text-sage">{a}</p>
                  <p className="mt-1 text-base font-bold">{b}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="drift absolute -left-4 -top-5 rounded-xl border border-edge bg-moss px-4 py-3 text-xs shadow-xl sm:-left-10">
            <p className="font-bold text-lime">New order · Meta ads</p>
            <p className="text-sage">$ 86 · just now</p>
          </div>
          <div className="drift absolute -bottom-5 -right-3 rounded-xl border border-edge bg-moss px-4 py-3 text-xs shadow-xl [animation-delay:-3s] sm:-right-8">
            <p className="font-bold">Ranking #3</p>
            <p className="text-sage">“handmade hair oil”</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-6">
        <p className="eyebrow !text-sage">Platforms we work in</p>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold text-cream/80">
          {platforms.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-edge bg-edge md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-night p-6">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="font-sans text-4xl font-extrabold text-lime">{s.value}</span>
                <span className="mt-1 block text-sm font-bold">{s.label}</span>
                <span className="mt-1 block text-xs text-sage">{s.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
