import { BOOK, PRICE, groups, owns } from "@/lib/content";

export function Search() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <p className="eyebrow">What you’re actually buying</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          When your customers search, <span className="h-serif text-lime italic">you’re the answer.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sage">
          Website, SEO, AI rankings, reviews and ads: the places a buyer looks before they buy, handled
          in one plan.
        </p>

        <div className="relative mx-auto mt-14 grid max-w-4xl items-center gap-6 md:grid-cols-[1fr_260px_1fr]" aria-hidden>
          <div className="card p-4 text-left text-xs md:-rotate-2">
            <p className="font-bold">Reviews</p>
            <p className="mt-2 text-lime">★★★★★</p>
            <p className="mt-1 text-sage">“Fast delivery and the oil smells amazing. Ordering again.”</p>
          </div>
          <div className="mx-auto w-[240px] rounded-[2rem] border-4 border-edge bg-night p-3 text-left">
            <div className="rounded-full bg-pine px-3 py-1.5 text-[10px] text-sage">best hair oil for dry scalp</div>
            <div className="mt-3 space-y-2 text-[10px]">
              <div className="rounded-lg bg-moss p-2">
                <p className="font-bold text-lime">AI overview</p>
                <p className="mt-1 text-sage">Cold-pressed oils with no synthetic fragrance suit dry scalps, for example…</p>
              </div>
              <div className="rounded-lg border border-edge p-2">
                <p className="text-sage">Sponsored · Shop now</p>
                <p className="font-bold">Your store — Hair elixirs</p>
              </div>
              <div className="rounded-lg border border-edge p-2">
                <p className="text-sage">yourstore.com</p>
                <p className="font-bold">Natural hair oils | Free shipping</p>
                <p className="text-lime">★ 4.9 · 312 reviews</p>
              </div>
            </div>
          </div>
          <div className="card p-4 text-left text-xs md:rotate-2">
            <p className="font-bold">Website report</p>
            <p className="mt-2 text-3xl font-extrabold text-lime">98</p>
            <p className="text-sage">Speed score, mobile</p>
          </div>
        </div>
        <a href="#services" className="btn-ghost mt-12 inline-block text-sm font-semibold">See what’s included</a>
      </div>
    </section>
  );
}

export function Offer() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-edge/60 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow">One plan, everything included</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {PRICE} a month. <span className="h-serif text-lime italic">Your whole growth team.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-sage">
          Most agencies sell one service and upsell the rest. We run the whole stack, built, managed and
          tuned by one team that shares your numbers.
        </p>

        <div className="mt-12 space-y-10">
          {groups.map((g) => (
            <div key={g.name}>
              <h3 className="text-lg font-extrabold">{g.name}</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {g.items.map((i) => (
                  <li key={i.t} className="card p-5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-moss text-lime" aria-hidden>
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12l4 4 10-10" />
                      </svg>
                    </span>
                    <p className="mt-4 text-sm font-extrabold">{i.t}</p>
                    <p className="mt-1 text-xs leading-relaxed text-sage">{i.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-edge bg-moss p-6 md:flex-row md:items-center">
          <p className="text-lg font-bold">
            All of it, {PRICE} a month.
            <span className="mt-1 block text-sm font-normal text-sage">
              Flat, month to month, with no percentage of your ad spend. A larger rebuild is quoted separately.
            </span>
          </p>
          <a href={BOOK} className="btn btn-lime">Book a call</a>
        </div>
      </div>
    </section>
  );
}

export function Owns() {
  return (
    <section className="bg-pine py-20">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <p className="eyebrow">No hostage situations</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Everything we build, <span className="h-serif text-lime italic">you own.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sage">
          Plenty of agencies keep the keys. Ours open accounts in your name from day one, so the work stays
          yours whether you stay with us or not.
        </p>
        <ul className="mx-auto mt-10 grid max-w-3xl gap-3 text-left sm:grid-cols-2">
          {owns.map((o) => (
            <li key={o} className="flex items-center gap-3 rounded-xl border border-edge bg-night px-4 py-3 text-sm">
              <span className="text-lime" aria-hidden>✓</span>
              {o}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 inline-flex rounded-full border border-edge px-5 py-2 text-sm">
          Leave anytime and take it all with you
        </p>
      </div>
    </section>
  );
}
