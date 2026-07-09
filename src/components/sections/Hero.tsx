"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrameSequence } from "@/lib/useFrameSequence";
import { filmScrubTimeline } from "@/lib/filmScrub";
import ModelViewer from "@/components/ModelViewer";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 1 — Hero. The car rotates slowly (first 35% of the turntable
 * film) while the headline parts on scroll-out. Wrapped in ModelViewer:
 * if a real glb is dropped in /public/models it takes over this stage.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, draw, lastProgress } = useFrameSequence("rotate");

  useEffect(() => {
    if (ready) draw(canvasRef.current, lastProgress.current);
    const onResize = () => draw(canvasRef.current, lastProgress.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── intro (plays once): headline chars rise, car fades up ──
      gsap.set(".hero-char", { yPercent: 115, opacity: 0 });
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .to(".hero-char", { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.05 }, 0.2)
        .from(".hero-sub", { y: 26, opacity: 0, duration: 0.9 }, "-=0.6")
        .from(".hero-canvas", { opacity: 0, scale: 1.05, duration: 1.6, ease: "power2.out" }, 0)
        .from(".hero-cue", { opacity: 0, duration: 0.8 }, "-=0.4");

      // ── master scrub: slow turntable + parallax text out ──
      filmScrubTimeline({
        trigger: root.current,
        draw, canvas: () => canvasRef.current,
        from: 0, to: 0.35, scrub: 0.6,
      })
        .to(".hero-title", { yPercent: -70, opacity: 0, ease: "none" }, 0.15)
        .to(".hero-sub", { yPercent: -160, opacity: 0, ease: "none" }, 0.1)
        .to(".hero-cue", { opacity: 0, duration: 0.2 }, 0);
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <div className="glow-blob left-1/2 top-[68%] h-[38vh] w-[64vw] -translate-x-1/2 bg-[#123a7a] opacity-30" />

        <div className="hero-title relative z-10 text-center">
          <p className="kicker mb-4">A fan-made concept study</p>
          <h1 className="display text-[clamp(64px,12vw,190px)]" aria-label="911 Carrera">
            {"911 Carrera".split("").map((c, i) => (
              <span key={i} className="hero-char inline-block will-change-transform">
                {c === " " ? " " : c}
              </span>
            ))}
          </h1>
        </div>
        <p className="hero-sub relative z-10 mt-4 text-[clamp(14px,1.5vw,20px)] tracking-[0.26em] uppercase text-[var(--text-dim)]">
          Born from heritage. Engineered for speed.
        </p>

        <div className="hero-canvas absolute inset-0">
          <ModelViewer>
            <canvas ref={canvasRef} className="img-blend absolute inset-0 h-full w-full" />
          </ModelViewer>
        </div>

        <div className="hero-cue absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[var(--text-dim)]">
          scroll
          <span className="block h-9 w-px animate-pulse bg-gradient-to-b from-[#8fd0ff] to-transparent" />
        </div>
      </div>
    </section>
  );
}
