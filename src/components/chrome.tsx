import { BOOK, footerCols } from "@/lib/content";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`font-sans text-xl font-extrabold tracking-tight ${className}`}>
      rare<span className="text-lime"> Input</span>
    </a>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-edge/60 bg-night/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 text-sm text-sage md:flex">
          <a href="#services" className="hover:text-cream">Services</a>
          <a href="#industries" className="hover:text-cream">Industries</a>
          <a href="#about" className="hover:text-cream">About</a>
        </nav>
        <div className="flex items-center gap-4">
          <a href="mailto:hello@rareinput.com" className="hidden text-sm font-semibold sm:block">
            hello@rareinput.com
          </a>
          <a href={BOOK} className="btn btn-lime !py-2 !text-sm">Book a call</a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-edge/60 pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="h-serif text-3xl">Growth made simple for Shopify brands.</p>
          <p className="mt-4 text-sm text-sage">LinkedIn · Facebook · Instagram</p>
        </div>
        {footerCols.map((c) => (
          <div key={c.h}>
            <p className="text-sm font-bold">{c.h}</p>
            <ul className="mt-4 space-y-2 text-sm text-sage">
              {c.l.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-sm font-bold">Talk to us</p>
          <p className="mt-4 text-sm text-sage">hello@rareinput.com</p>
          <p className="mt-2 text-sm text-sage">Noida, India</p>
          <a href={BOOK} className="btn btn-lime mt-5 !py-2 !text-sm">Book a call</a>
        </div>
      </div>
      <p
        aria-hidden
        className="mt-14 select-none text-center font-sans text-[22vw] font-extrabold leading-[0.8] tracking-tighter text-pine"
      >
        rare Input
      </p>
      <div className="border-t border-edge/60 py-5 text-center text-xs text-sage">
        © {new Date().getFullYear()} rare Input. Design study built for inspiration.
      </div>
    </footer>
  );
}
