"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useFrameSequence } from "@/lib/useFrameSequence";
import { filmScrubTimeline } from "@/lib/filmScrub";

/**
 * Section 9 — Final reveal. Back to the studio: the turntable film
 * finishes its rotation (0.35 → 1) under the closing headline and CTAs.
 */
export default function FinalReveal() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, draw, lastProgress } = useFrameSequence("rotate");

  useEffect(() => {
    if (ready) draw(canvasRef.current, lastProgress.current || 0.35);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      filmScrubTimeline({
        trigger: root.current,
        draw, canvas: () => canvasRef.current,
        from: 0.35, to: 1, scrub: 0.55,
      })
        .fromTo(".fin-stage", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, 0)
        .fromTo(".fin-char", { yPercent: 120, opacity: 0 }, {
          yPercent: 0, opacity: 1, stagger: 0.015, duration: 0.25, ease: "power3.out",
        }, 0.35)
        .fromTo(".fin-ctas", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.15, ease: "power3.out" }, 0.62)
        .fromTo(".fin-glow", { opacity: 0 }, { opacity: 0.3, duration: 0.3 }, 0.4);
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const line = "Every curve has a purpose.";

  return (
    <section ref={root} className="relative h-[300vh]" id="reveal">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <div className="fin-stage absolute inset-0">
          <canvas ref={canvasRef} className="img-blend absolute inset-0 h-full w-full" />
        </div>
        <div className="fin-glow glow-blob left-1/2 top-[70%] h-[36vh] w-[64vw] -translate-x-1/2 bg-[#1b4fd8] opacity-0" />

        <h2 className="display relative z-10 mt-[-30vh] max-w-[16ch] text-center text-[clamp(38px,6.4vw,104px)]" aria-label={line}>
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden align-top">
              {word.split("").map((c, i) => (
                <span key={i} className="fin-char inline-block will-change-transform">{c}</span>
              ))}
              <span className="inline-block">&nbsp;</span>
            </span>
          ))}
        </h2>

        <div className="fin-ctas absolute bottom-[10vh] z-10 flex flex-wrap items-center justify-center gap-5">
          <a className="cta-glow" href="#story">Explore the 911</a>
          <a className="cta-ghost" href="#configure">Configure your drive</a>
        </div>
      </div>
    </section>
  );
}
