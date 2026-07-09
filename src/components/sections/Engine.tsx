"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useFrameSequence } from "@/lib/useFrameSequence";
import { filmScrubTimeline } from "@/lib/filmScrub";

const STATS: Array<[number, string, string]> = [
  [394, "PS", "power"],
  [450, "Nm", "torque"],
  [4.1, "s", "0–100 km/h"],
];

/**
 * Section 3 — Rear engine. The film moves behind the car and the body
 * turns x-ray, revealing the glowing flat-six. Stat counters count up
 * on the same scrubbed timeline (scroll back = they count down).
 */
export default function Engine() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, draw, lastProgress } = useFrameSequence("engine");

  useEffect(() => {
    if (ready) draw(canvasRef.current, lastProgress.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = filmScrubTimeline({
        trigger: root.current,
        draw, canvas: () => canvasRef.current,
        scrub: 0.6,
      })
        .fromTo(".eng-stage", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, 0)
        .fromTo(".eng-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.3)
        // heat shimmer glow builds as the x-ray reveals
        .fromTo(".eng-glow", { opacity: 0 }, { opacity: 0.5, duration: 0.25 }, 0.45)
        .fromTo(".eng-stats", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.62);

      // scrubbed stat counters — one tween per number
      STATS.forEach(([target], i) => {
        const obj = { v: 0 };
        const el = () => document.querySelector(`.eng-num-${i}`);
        tl.to(obj, {
          v: target,
          duration: 0.25,
          ease: "power1.out",
          onUpdate: () => {
            const n = target % 1 ? obj.v.toFixed(1) : Math.round(obj.v).toString();
            const node = el();
            if (node) node.textContent = n;
          },
        }, 0.64 + i * 0.03);
      });
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} className="relative h-[340vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="eng-stage relative h-full w-full">
          <canvas ref={canvasRef} className="img-blend absolute inset-0 h-full w-full" />
          <div className="eng-glow glow-blob left-1/2 top-[55%] h-[36vh] w-[44vw] -translate-x-1/2 bg-[#2f7bff] opacity-0" />

          <div className="eng-head pointer-events-none absolute left-[7vw] top-[12vh] z-10 max-w-[42ch]">
            <p className="kicker mb-3">03 — Rear engine</p>
            <h2 className="display text-[clamp(30px,4.2vw,58px)]">3.0-litre twin-turbo flat-6.<br />The heart still beats at the rear.</h2>
          </div>

          <div className="eng-stats absolute bottom-[9vh] left-1/2 z-10 flex -translate-x-1/2 gap-[7vw] text-center">
            {STATS.map(([, unit, label], i) => (
              <div key={label}>
                <div className="display text-[clamp(30px,4vw,60px)] text-[var(--sky-bright)]">
                  <span className={`eng-num-${i}`}>0</span>
                  <span className="ml-1 text-[0.5em] text-[var(--text-dim)]">{unit}</span>
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-[var(--text-dim)]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
