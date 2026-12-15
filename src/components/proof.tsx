import { BOOK, industries, team, timeline, tools, wins } from "@/lib/content";
import Image from "next/image";

export function How() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          From first call to <span className="h-serif text-lime italic">full engine</span> in four weeks. Then it compounds.
        </h2>
        <p className="mt-5 max-w-xl text-sage">
          Our onboarding is deliberate and quick, and nothing is done in a corner. You can see every change.
        </p>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-edge bg-edge md:grid-cols-4">
          {timeline.map((t, i) => (
            <li key={t.title} className="bg-night p-6">
              <p className="text-xs font-bold text-lime">{t.when}</p>
              <p className="mt-3 text-lg font-extrabold">{t.title}</p>
              <p className="mt-2 text-sm text-sage">{t.body}</p>
              {i === 0 && (
                <a href={BOOK} className="btn btn-lime mt-5 !py-2 !text-sm">Book a call</a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-edge/60 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-edge">
          <Image src="/founder.webp" alt="Apoorv Dwivedi, founder of rare Input" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="eyebrow">Who does the work</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight">
            A senior team, backed by <span className="h-serif text-lime italic">software we built ourselves.</span>
          </h2>
          <ul className="mt-8 space-y-6">
            {team.map((t) => (
              <li key={t.t}>
                <p className="font-extrabold">{t.t}</p>
                <p className="mt-1 text-sm text-sage">{t.d}</p>
              </li>
            ))}
          </ul>
          <a href="#tools" className="btn-ghost mt-8 inline-block text-sm font-semibold">See what’s included</a>
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-20 bg-pine py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow text-center">Who we work with</p>
        <h2 className="mt-3 text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
          Twelve kinds of store, <span className="h-serif text-lime italic">including yours.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-sage">
          Same plan, same price. We tune how it runs to the way your customers search and buy.
        </p>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <li key={i} className="flex items-center justify-between rounded-xl border border-edge bg-night px-4 py-4 text-sm font-semibold">
              {i}
              <span className="text-lime" aria-hidden>+</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Wins() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow text-center">Real clients, real work</p>
        <h2 className="mt-3 text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
          A few of our <span className="h-serif text-lime italic">recent</span> wins
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {wins.map((w) => (
            <article key={w.client} className="card flex flex-col p-6">
              <p className="text-xs text-sage">{w.tag}</p>
              <p className="mt-1 text-sm font-bold">{w.client}</p>
              <p className="h-serif mt-8 text-6xl text-lime">{w.big}</p>
              <p className="mt-3 flex-1 text-sm text-sage">{w.line}</p>
              <a href="#" className="mt-6 text-sm font-bold underline decoration-edge underline-offset-4 hover:decoration-lime">
                {w.link}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Tools() {
  return (
    <section id="tools" className="scroll-mt-20 border-t border-edge/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow text-center">Free to try</p>
        <h2 className="mt-3 text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
          Don’t take our word for it. <span className="h-serif text-lime italic">Use our tools.</span>
        </h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {tools.map((t) => (
            <li key={t.name}>
              <a href={t.href} className="card block h-full p-5 transition hover:border-lime">
                <p className="text-sm font-extrabold">{t.name}</p>
                <p className="mt-2 text-xs text-sage">{t.d}</p>
                <p className="mt-4 text-xs font-bold text-lime">Free Chrome extension</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
