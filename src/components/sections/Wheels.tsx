"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useFrameSequence } from "@/lib/useFrameSequence";
import { filmScrubTimeline } from "@/lib/filmScrub";

/* circular callouts around the wheel close-up (viewport %) */
const TAGS = [
  { label: "245/35 ZR20 tyre", x: 24, y: 26 },
  { label: "Cross-drilled disc", x: 72, y: 30 },
  { label: "Fixed caliper", x: 76, y: 66 },
  { label: "Adaptive damper", x: 22, y: 70 },
];

/**
 * Section 5 — Wheels & brakes. The film pushes into the front wheel;
 * four circular labels orbit in around it, and the disc glow blooms
 * as the "caliper clamps" beat lands late in the scrub.
 */
export default function Wheels() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, draw, lastProgress } = useFrameSequence("wheel");

  useEffect(() => {
    if (ready) draw(canvasRef.current, lastProgress.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      filmScrubTimeline({
        trigger: root.current,
        draw, canvas: () => canvasRef.current,
        scrub: 0.6,
      })
        .fromTo(".whl-stage", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, 0)
        .fromTo(".whl-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.1)
        // brake disc glow blooms as we get close
        .fromTo(".whl-glow", { opacity: 0 }, { opacity: 0.55, duration: 0.2 }, 0.55)
        // circular labels ring in around the wheel
        .fromTo(".whl-tag",
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, stagger: 0.05, duration: 0.12, ease: "back.out(2)" },
          0.6
        )
        .fromTo(".whl-ring",
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.05, duration: 0.14, ease: "power2.out" },
          0.6
        );
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="whl-stage relative h-full w-full">
          <canvas ref={canvasRef} className="img-blend absolute inset-0 h-full w-full" />
          <div className="whl-glow glow-blob left-1/2 top-1/2 h-[34vh] w-[30vw] -translate-x-1/2 -translate-y-1/2 bg-[#ffb347] opacity-0 mix-blend-screen" />

          <div className="whl-head pointer-events-none absolute left-[7vw] top-[12vh] z-10 max-w-[38ch]">
            <p className="kicker mb-3">05 — Wheels &amp; brakes</p>
            <h2 className="display text-[clamp(30px,4.2vw,58px)]">Grip, control, and confidence<br />at every corner.</h2>
          </div>

          {TAGS.map((t) => (
            <div key={t.label} className="absolute z-10" style={{ left: `${t.x}%`, top: `${t.y}%` }}>
              <span className="whl-ring absolute -left-5 -top-5 block h-10 w-10 rounded-full border border-[#8fd0ff]/60" />
              <span className="absolute -left-1 -top-1 block h-2 w-2 rounded-full bg-[#8fd0ff]" />
              <span className="whl-tag absolute left-6 top-[-6px] whitespace-nowrap rounded-full border border-white/10 bg-black/45 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] backdrop-blur-sm">
                {t.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
