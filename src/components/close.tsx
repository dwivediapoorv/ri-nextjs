"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";

export function Faq() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl px-5">
        <p className="eyebrow text-center">FAQ</p>
        <h2 className="mt-3 text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
          Questions owners <span className="h-serif text-lime italic">actually</span> ask.
        </h2>
        <div className="mt-10 divide-y divide-edge border-y border-edge">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {f.q}
                <span className="text-lime transition group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-sm text-sage">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-lg border border-edge bg-night px-4 py-3 text-sm placeholder:text-sage/60 focus:border-lime focus:outline-none";

export function Book() {
  const [sent, setSent] = useState(false);
  return (
    <section id="book" className="scroll-mt-20 bg-pine py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow text-center">No pitch deck. No pressure.</p>
        <h2 className="mt-3 text-center text-4xl font-extrabold tracking-tight sm:text-6xl">
          See if it <span className="h-serif text-lime italic">fits.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-sage">
          A real conversation about your store, with someone who can tell you if we’re the right fit, and
          if we’re not, who is.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="font-extrabold">On the call</p>
            <p className="h-serif mt-1 text-4xl text-lime italic">here’s what you’ll get.</p>
            <ul className="mt-6 space-y-3 text-sm text-sage">
              <li>✓ We look at your store and marketing together, live.</li>
              <li>✓ Straight answers on what’s working and what isn’t.</li>
              <li>✓ A clear next step, whether or not you hire us.</li>
            </ul>
          </div>

          <div className="card p-6">
            {sent ? (
              <div role="status" className="py-10 text-center">
                <p className="h-serif text-4xl text-lime">Thanks, we’ll be in touch.</p>
                <p className="mt-2 text-sm text-sage">Expect a reply within one working day.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <p className="font-extrabold">Tell us about your business</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-xs font-semibold">First name
                    <input required name="first" autoComplete="given-name" className={`${inputCls} mt-1`} />
                  </label>
                  <label className="text-xs font-semibold">Last name
                    <input required name="last" autoComplete="family-name" className={`${inputCls} mt-1`} />
                  </label>
                </div>
                <label className="block text-xs font-semibold">Email
                  <input required type="email" name="email" autoComplete="email" className={`${inputCls} mt-1`} />
                </label>
                <label className="block text-xs font-semibold">Phone
                  <input type="tel" name="phone" autoComplete="tel" className={`${inputCls} mt-1`} />
                </label>
                <label className="block text-xs font-semibold">Store website
                  <input name="site" placeholder="https://" className={`${inputCls} mt-1`} />
                </label>
                <label className="block text-xs font-semibold">What do you want help with?
                  <select name="need" className={`${inputCls} mt-1`} defaultValue="">
                    <option value="" disabled>Select one</option>
                    <option>A new store</option>
                    <option>More search traffic</option>
                    <option>Ads that pay back</option>
                    <option>All of it</option>
                  </select>
                </label>
                <label className="flex items-start gap-3 text-xs text-sage">
                  <input type="checkbox" required className="mt-0.5 accent-[#c9f53b]" />
                  I agree to be contacted about my enquiry by email, phone or message.
                </label>
                <button type="submit" className="btn btn-lime w-full">Pick your call time</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
