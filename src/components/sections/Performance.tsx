"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useFrameSequence } from "@/lib/useFrameSequence";
import { filmScrubTimeline } from "@/lib/filmScrub";

const SPECS: Array<[string, string]> = [
  ["394 PS", "power"],
  ["294 km/h", "top speed"],
  ["4.1 s", "0–100 km/h"],
];

/**
 * Section 8 — Performance. The tunnel film: headlights snap on, the car
 * launches past camera. Speed lines and a light-streak overlay ride the
 * same scrub; the three hero specs land as the car passes.
 */
export default function Performance() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, draw, lastProgress } = useFrameSequence("tunnel");

  useEffect(() => {
    if (ready) draw(canvasRef.current, lastProgress.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      filmScrubTimeline({
        trigger: root.current,
        draw, canvas: () => canvasRef.current,
        scrub: 0.55,
      })
        .fromTo(".perf-stage", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, 0)
        .fromTo(".perf-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.08)
        // speed lines stream as the car launches (mid-film)
        .fromTo(".perf-line", { xPercent: 130, opacity: 0 }, {
          xPercent: -260, opacity: 0.8, duration: 0.4,
          stagger: { each: 0.025, repeat: 1 }, ease: "power1.in",
        }, 0.42)
        // specs punch in as the car blows past camera
        .fromTo(".perf-spec", { opacity: 0, y: 36, filter: "blur(6px)" }, {
          opacity: 1, y: 0, filter: "blur(0px)",
          stagger: 0.06, duration: 0.14, ease: "power3.out",
        }, 0.6);
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} className="relative h-[320vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="perf-stage relative h-full w-full">
          <canvas ref={canvasRef} className="img-blend absolute inset-0 h-full w-full" />

          {/* speed lines */}
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="perf-line absolute block h-px will-change-transform"
              style={{
                top: `${16 + i * 9}%`,
                left: 0,
                width: `${28 + (i % 4) * 15}vw`,
                background: "linear-gradient(to right, transparent, rgba(143,208,255,0.85), transparent)",
                opacity: 0,
              }}
            />
          ))}

          <div className="perf-head pointer-events-none absolute left-[7vw] top-[12vh] z-10 max-w-[36ch]">
            <p className="kicker mb-3">08 — Performance</p>
            <h2 className="display text-[clamp(32px,4.4vw,62px)]">Light the tunnel.</h2>
          </div>

          <div className="absolute bottom-[10vh] left-1/2 z-10 flex -translate-x-1/2 gap-[6vw] text-center">
            {SPECS.map(([v, k]) => (
              <div key={k} className="perf-spec">
                <div className="display text-[clamp(26px,3.4vw,50px)] text-[var(--sky-bright)]">{v}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-[var(--text-dim)]">{k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
