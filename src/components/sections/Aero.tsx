"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useFrameSequence } from "@/lib/useFrameSequence";
import { filmScrubTimeline } from "@/lib/filmScrub";

/**
 * Section 6 — Aerodynamics. The airflow film plays reversed-at-extract
 * so streamlines BUILD over the body as you scroll. Extra drifting
 * particles ride on top for depth.
 */
export default function Aero() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, draw, lastProgress } = useFrameSequence("aero");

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
        .fromTo(".aero-stage", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, 0)
        .fromTo(".aero-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.12)
        // wind particles stream across, ramping with the streamlines
        .fromTo(".aero-p", { xPercent: -40, opacity: 0 }, {
          xPercent: 260, opacity: 0.7, duration: 0.55,
          stagger: { each: 0.02, repeat: 1 }, ease: "none",
        }, 0.3)
        .fromTo(".aero-note", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.66);
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="aero-stage relative h-full w-full">
          <canvas ref={canvasRef} className="img-blend absolute inset-0 h-full w-full" />

          {/* streaming particles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="aero-p absolute block rounded-full bg-[#8fd0ff]"
              style={{
                left: `${(i * 7) % 40}%`,
                top: `${20 + (i * 11) % 55}%`,
                width: 2 + (i % 3),
                height: 2 + (i % 3),
                opacity: 0,
                boxShadow: "0 0 8px rgba(143,208,255,0.9)",
              }}
            />
          ))}

          <div className="aero-head pointer-events-none absolute left-[7vw] top-[12vh] z-10 max-w-[36ch]">
            <p className="kicker mb-3">06 — Aerodynamics</p>
            <h2 className="display text-[clamp(32px,4.4vw,62px)]">Airflow shaped<br />for stability.</h2>
          </div>

          <div className="aero-note absolute bottom-[10vh] left-1/2 z-10 -translate-x-1/2 text-center">
            <p className="max-w-[46ch] text-[clamp(12px,1.1vw,15px)] text-[var(--text-dim)]">
              Every line the air draws over the body ends at the active rear spoiler — rising only when stability asks for it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
