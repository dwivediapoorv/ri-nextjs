import { BOOK, pains } from "@/lib/content";

function Visual({ kind }: { kind: string }) {
  if (kind === "chart-down")
    return (
      <svg viewBox="0 0 200 90" className="h-full w-full">
        <path d="M5 15 L60 30 L110 50 L160 70 L195 80" fill="none" stroke="#c9f53b" strokeWidth="2.5" />
        <path d="M5 85 H195" stroke="#1f4a3b" />
        <text x="110" y="14" fill="#9db3a7" fontSize="9">Promised</text>
        <text x="130" y="88" fill="#9db3a7" fontSize="9">Delivered</text>
      </svg>
    );
  if (kind === "bars")
    return (
      <svg viewBox="0 0 200 90" className="h-full w-full">
        {[60, 40, 70, 50, 80, 35].map((h, i) => (
          <rect key={i} x={12 + i * 30} y={85 - h} width="18" height={h} rx="3" fill={i % 2 ? "#1f4a3b" : "#c9f53b"} />
        ))}
        <text x="12" y="10" fill="#9db3a7" fontSize="9">12-month contract</text>
      </svg>
    );
  return (
    <div className="grid h-full grid-cols-2 content-center gap-3 px-6 text-xs text-sage">
      {["Store", "Ads", "Analytics", "Domain"].map((x) => (
        <div key={x} className="flex items-center justify-between rounded-md bg-moss px-3 py-2">
          <span>{x}</span>
          <span className="font-bold text-lime">8</span>
        </div>
      ))}
    </div>
  );
}

export function Pain() {
  return (
    <>
      <section className="border-t border-edge/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow text-center">Agency stigma</p>
          <h2 className="h-serif mt-3 text-center text-5xl italic sm:text-6xl">Sound familiar?</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {pains.map((p) => (
              <article key={p.title} className="card p-5">
                <div className="h-36 rounded-xl bg-night p-3" aria-hidden>
                  <Visual kind={p.visual} />
                </div>
                <h3 className="mt-5 text-lg font-extrabold leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-sage">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-pine py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center">
          <div>
            <p className="h-serif text-4xl sm:text-5xl">“I just need more customers.”</p>
            <p className="mt-2 text-sm text-sage">Every store owner we meet says some version of this.</p>
          </div>
          <div className="max-w-sm text-sm text-sage">
            <p>
              They have been sold a dozen small things at once. We sell one: a team that handles the store,
              search, ads and tracking as a single plan.
            </p>
            <a href={BOOK} className="btn btn-lime mt-5">Book a call</a>
          </div>
        </div>
      </section>
    </>
  );
}
