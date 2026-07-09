"use client";

import { useEffect, useRef } from "react";

/**
 * The brand homepage below the film — manifesto → heritage → craft →
 * numbers → specs → quote → gallery → CTA → footer, one continuous
 * story. Reveals use IntersectionObserver + a scroll-position fallback
 * (IO callbacks can be skipped on instant anchor jumps).
 */
const SPECS: Array<[string, string]> = [
  ["Engine", "3.0-litre twin-turbo flat-6, rear-mounted"],
  ["Power", "394 PS (290 kW)"],
  ["Torque", "450 Nm"],
  ["Transmission", "8-speed PDK dual-clutch"],
  ["0–100 km/h", "4.1 seconds"],
  ["Top speed", "294 km/h"],
];

export default function BrandPage() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.18 }
    );
    el.querySelectorAll("[data-reveal]").forEach((n) => io.observe(n));
    const revealNow = () => {
      el.querySelectorAll("[data-reveal]:not(.in)").forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.top < innerHeight * 0.92 && r.bottom > 0) n.classList.add("in");
      });
    };
    addEventListener("scroll", revealNow, { passive: true });
    revealNow();

    // sticky nav appears once the film chapters are behind us
    const nav = document.getElementById("brandnav");
    const onScroll = () => {
      const past = el.getBoundingClientRect().top < innerHeight * 0.6;
      nav?.classList.toggle("nav-on", past);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", revealNow);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  /* eslint-disable @next/next/no-img-element */
  return (
    <div ref={root}>
      {/* sticky nav */}
      <nav
        id="brandnav"
        className="pointer-events-none fixed inset-x-0 top-0 z-[80] flex -translate-y-2 items-center justify-between px-[4vw] py-4 opacity-0 backdrop-blur-xl transition-all duration-500 [&.nav-on]:pointer-events-auto [&.nav-on]:translate-y-0 [&.nav-on]:opacity-100"
        style={{ background: "color-mix(in srgb, var(--bg) 80%, transparent)" }}
      >
        <span className="text-[13px] uppercase tracking-[0.4em] text-[var(--sky)]">911 Carrera</span>
        <div className="hidden gap-[2.4vw] md:flex">
          {[["Story", "#story"], ["Craft", "#craft"], ["Specs", "#specs"], ["Gallery", "#gallery"]].map(([l, h]) => (
            <a key={l} href={h} className="text-[12px] uppercase tracking-[0.18em] text-[var(--text-dim)] transition-colors hover:text-[var(--text)]">{l}</a>
          ))}
        </div>
        <a href="#configure" className="rounded-full border border-[var(--sky)]/60 px-5 py-2 text-[12px] uppercase tracking-[0.18em] text-[var(--sky)]">Configure</a>
      </nav>

      {/* manifesto */}
      <section id="story" className="mx-auto max-w-[1500px] px-[7vw] py-[22vh] text-center">
        <div data-reveal>
          <p className="kicker mb-4">The idea</p>
          <h2 className="display mx-auto max-w-[16ch] text-[clamp(40px,7vw,110px)]">Some shapes are never finished.</h2>
        </div>
      </section>

      {/* heritage — the classic 911 footage take */}
      <section className="mx-auto grid max-w-[1500px] items-center gap-[6vw] px-[7vw] py-[14vh] md:grid-cols-2">
        <div data-reveal>
          <p className="kicker mb-4">Heritage</p>
          <h2 className="display text-[clamp(32px,4.4vw,64px)]">Sixty years, one silhouette.</h2>
          <p className="mt-4 max-w-[44ch] leading-relaxed text-[var(--text-dim)]">
            Since 1963 the 911 has kept its engine where nobody said it should be — and won everywhere anyway. The shape refuses to age because it was never fashionable. It was correct.
          </p>
        </div>
        <img data-reveal src="img/heritage.webp" alt="Classic air-cooled 911" className="img-blend w-full rounded-md" />
      </section>

      {/* craft 1 — engine */}
      <section id="craft" className="mx-auto grid max-w-[1500px] items-center gap-[6vw] px-[7vw] py-[14vh] md:grid-cols-2">
        <img data-reveal src="img/craft-engine.webp" alt="Flat-six engine bay" className="img-blend w-full rounded-md md:order-1" />
        <div data-reveal className="md:order-2">
          <p className="kicker mb-4">Craft — 01</p>
          <h2 className="display text-[clamp(32px,4.4vw,64px)]">The boxer that breathes fire.</h2>
          <p className="mt-4 max-w-[44ch] leading-relaxed text-[var(--text-dim)]">
            Two turbos feed six horizontally-opposed cylinders hung behind the rear axle. 394 PS, delivered with the balance only a flat engine sitting that low can give.
          </p>
        </div>
      </section>

      {/* craft 2 — brakes */}
      <section className="mx-auto grid max-w-[1500px] items-center gap-[6vw] px-[7vw] py-[14vh] md:grid-cols-2">
        <div data-reveal>
          <p className="kicker mb-4">Craft — 02</p>
          <h2 className="display text-[clamp(32px,4.4vw,64px)]">Stopping is a performance figure.</h2>
          <p className="mt-4 max-w-[44ch] leading-relaxed text-[var(--text-dim)]">
            Cross-drilled discs behind twenty-inch wheels, clamped by fixed calipers. The 911 sheds speed the way it builds it — without drama.
          </p>
        </div>
        <img data-reveal src="img/craft-wheel.webp" alt="Brake and wheel detail" className="img-blend w-full rounded-md" />
      </section>

      {/* numbers strip */}
      <section className="flex flex-wrap justify-center gap-[8vw] px-[7vw] py-[14vh] text-center">
        {[["3.0 L", "twin-turbo flat-6"], ["394", "PS"], ["8", "PDK gears"], ["294", "km/h"]].map(([n, l]) => (
          <div key={l} data-reveal>
            <div className="display text-[clamp(38px,5vw,76px)] text-[var(--sky)]">{n}</div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-[var(--text-dim)]">{l}</div>
          </div>
        ))}
      </section>

      {/* specifications */}
      <section id="specs" className="px-[7vw] py-[14vh]">
        <div data-reveal>
          <p className="kicker mb-8 text-center">Specifications</p>
          <table className="mx-auto w-full max-w-[760px] border-collapse">
            <tbody>
              {SPECS.map(([k, v]) => (
                <tr key={k} className="border-b border-white/10">
                  <td className="py-4 pr-4 text-[12px] uppercase tracking-[0.12em] text-[var(--text-dim)]">{k}</td>
                  <td className="py-4 text-right text-[clamp(13px,1.2vw,16px)]">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* quote */}
      <section className="mx-auto max-w-[34ch] px-[7vw] py-[14vh] text-center">
        <div data-reveal>
          <blockquote className="text-[clamp(22px,2.8vw,40px)] font-medium leading-tight tracking-tight">
            &ldquo;It is the only car you can drive to the office, to the track, and into your old age.&rdquo;
          </blockquote>
          <cite className="mt-6 block text-[12px] not-italic uppercase tracking-[0.25em] text-[var(--text-dim)]">A lifelong owner</cite>
        </div>
      </section>

      {/* gallery */}
      <section id="gallery" className="mx-auto grid max-w-[1500px] grid-cols-12 gap-4 px-[7vw] py-[14vh]">
        <img data-reveal src="img/g-rear.webp" alt="Rear three-quarter" className="col-span-12 aspect-[4/3] rounded-md object-cover md:col-span-7" />
        <img data-reveal src="img/g-front.webp" alt="Front view" className="col-span-12 aspect-[4/5] rounded-md object-cover md:col-span-5" />
        <img data-reveal src="img/g-interior.webp" alt="Cockpit gauges" className="col-span-12 aspect-square rounded-md object-cover md:col-span-5" />
        <img data-reveal src="img/g-tunnel.webp" alt="Tunnel run" className="col-span-12 aspect-[16/10] rounded-md object-cover md:col-span-7" />
      </section>

      {/* closing CTA */}
      <section id="configure" className="px-[7vw] py-[20vh] text-center">
        <div data-reveal>
          <h2 className="display mx-auto max-w-[14ch] text-[clamp(36px,5.6vw,84px)]">The rear-engine argument, settled daily.</h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <a className="cta-glow" href="#">Explore the 911</a>
            <a className="cta-ghost" href="#">Configure your drive</a>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-white/10 px-[7vw] pb-10 pt-[9vh]">
        <div className="mx-auto grid max-w-[1500px] gap-[5vw] md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <span className="text-[13px] uppercase tracking-[0.4em] text-[var(--sky)]">911 Carrera</span>
            <p className="mt-4 max-w-[36ch] text-[13px] leading-relaxed text-[var(--text-dim)]">
              A fan-made concept study celebrating the world&apos;s most persistent sports car. Not affiliated with Porsche AG.
            </p>
          </div>
          {[["Model", ["Story", "#story"], ["Craft", "#craft"], ["Specs", "#specs"]],
            ["Site", ["Gallery", "#gallery"], ["Configure", "#configure"], ["Top", "#"]],
            ["About", ["Concept study", "#"], ["Imagery: AI-generated", "#"], ["Contact", "#"]]].map(([h, ...links]) => (
            <div key={h as string}>
              <h4 className="mb-4 text-[11px] uppercase tracking-[0.3em] text-[var(--text-dim)]">{h as string}</h4>
              {(links as Array<[string, string]>).map(([l, href]) => (
                <a key={l} href={href} className="mb-2.5 block text-[14px] text-[var(--text-dim)] transition-colors hover:text-[var(--text)]">{l}</a>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-[8vh] text-center text-[11px] uppercase tracking-[0.2em] text-white/30">
          © 2026 — an educational concept. All imagery AI-generated. &ldquo;911&rdquo; and &ldquo;Carrera&rdquo; are trademarks of their owner.
        </p>
      </footer>
    </div>
  );
}
