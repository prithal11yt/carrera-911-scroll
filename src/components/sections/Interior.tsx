"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useFrameSequence } from "@/lib/useFrameSequence";
import { filmScrubTimeline } from "@/lib/filmScrub";

/**
 * Section 7 — Interior. The film glides through the cockpit and ends on
 * the tachometer; a scrubbed speed counter runs 0 → 100 km/h in sync
 * with the camera settling on the gauges.
 */
export default function Interior() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, draw, lastProgress } = useFrameSequence("interior");

  useEffect(() => {
    if (ready) draw(canvasRef.current, lastProgress.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const speed = { v: 0 };
      filmScrubTimeline({
        trigger: root.current,
        draw, canvas: () => canvasRef.current,
        scrub: 0.6,
      })
        .fromTo(".int-stage", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, 0)
        .fromTo(".int-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.1)
        .fromTo(".int-speedwrap", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.1, ease: "power3.out" }, 0.55)
        // 0 → 100 km/h as the camera lands on the gauges
        .to(speed, {
          v: 100,
          duration: 0.3,
          ease: "power2.in",
          onUpdate: () => {
            const el = document.querySelector(".int-speed");
            if (el) el.textContent = String(Math.round(speed.v));
          },
        }, 0.58);
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="int-stage relative h-full w-full">
          <canvas ref={canvasRef} className="img-blend absolute inset-0 h-full w-full" />

          <div className="int-head pointer-events-none absolute left-[7vw] top-[12vh] z-10 max-w-[38ch]">
            <p className="kicker mb-3">07 — Interior</p>
            <h2 className="display text-[clamp(32px,4.4vw,62px)]">Driver-focused<br />from the first touch.</h2>
          </div>

          <div className="int-speedwrap absolute bottom-[10vh] left-1/2 z-10 -translate-x-1/2 text-center">
            <div className="display text-[clamp(44px,6vw,92px)] text-[var(--sky-bright)]">
              <span className="int-speed tabular-nums">0</span>
              <span className="ml-2 text-[0.35em] text-[var(--text-dim)]">km/h</span>
            </div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-[var(--text-dim)]">in 4.1 seconds</div>
          </div>
        </div>
      </div>
    </section>
  );
}
