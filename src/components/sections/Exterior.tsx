"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useFrameSequence } from "@/lib/useFrameSequence";
import { filmScrubTimeline } from "@/lib/filmScrub";

/** silhouette highlights, placed along the side profile (viewport %) */
const MARKS = [
  { label: "Low stance", x: 30, y: 66 },
  { label: "Aerodynamic roofline", x: 52, y: 30 },
  { label: "Muscular rear", x: 74, y: 52 },
];

/**
 * Section 2 — Exterior. Camera arcs to the side profile (film scrub)
 * while a glowing sweep traces the silhouette and three highlight
 * markers stagger in with connector ticks.
 */
export default function Exterior() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, draw, lastProgress } = useFrameSequence("side");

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
        .fromTo(".ext-stage", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, 0)
        .fromTo(".ext-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.08)
        // glowing sweep traces the body line once the profile settles
        .fromTo(".ext-sweep", { xPercent: -120, opacity: 0 }, { xPercent: 120, opacity: 0.9, duration: 0.28, ease: "power1.inOut" }, 0.45)
        // highlight markers pop in with their ticks
        .fromTo(".ext-mark", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, stagger: 0.06, duration: 0.12, ease: "back.out(2)" }, 0.6)
        .to(".ext-head", { opacity: 0, y: -30, duration: 0.1, ease: "power2.in" }, 0.9);
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="ext-stage relative h-full w-full">
          <canvas ref={canvasRef} className="img-blend absolute inset-0 h-full w-full" />

          {/* glowing silhouette sweep */}
          <div
            className="ext-sweep pointer-events-none absolute top-[22%] left-0 h-[52%] w-[40vw] opacity-0"
            style={{
              background: "linear-gradient(100deg, transparent, rgba(143,208,255,0.16), transparent)",
              mixBlendMode: "screen",
            }}
          />

          <div className="ext-head pointer-events-none absolute left-[7vw] top-[12vh] z-10 max-w-[40ch]">
            <p className="kicker mb-3">02 — Exterior design</p>
            <h2 className="display text-[clamp(32px,4.4vw,62px)]">An unmistakable shape,<br />refined over generations.</h2>
          </div>

          {MARKS.map((m) => (
            <div key={m.label} className="ext-mark absolute z-10 flex items-center gap-3" style={{ left: `${m.x}%`, top: `${m.y}%` }}>
              <span className="relative block h-3 w-3 rounded-full border border-[#8fd0ff]">
                <span className="absolute inset-[3px] rounded-full bg-[#8fd0ff]" />
              </span>
              <span className="whitespace-nowrap rounded-full border border-white/10 bg-black/40 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[var(--text)] backdrop-blur-sm">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
