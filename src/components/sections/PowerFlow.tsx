"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 4 — Power flow. Pure GSAP over the open-engine still: glowing
 * energy travels engine → PDK → rear wheels along SVG paths (dashoffset
 * scrub), while the 8-speed PDK copy steps in. No video needed here.
 */
export default function PowerFlow() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      })
        .fromTo(".pf-stage", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, 0)
        .fromTo(".pf-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.08)
        // energy pulses: engine → gearbox → wheels, both sides
        .fromTo(".pf-path-1", { strokeDashoffset: 620, opacity: 1 }, { strokeDashoffset: -160, duration: 0.5, ease: "power1.inOut" }, 0.22)
        .fromTo(".pf-path-2", { strokeDashoffset: 620, opacity: 1 }, { strokeDashoffset: -160, duration: 0.5, ease: "power1.inOut" }, 0.3)
        // PDK node lights up as power passes through it
        .fromTo(".pf-node", { opacity: 0.2, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.15, ease: "back.out(2.5)" }, 0.42)
        .fromTo(".pf-pdk", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.5)
        .fromTo(".pf-wheelglow", { opacity: 0 }, { opacity: 0.75, duration: 0.15 }, 0.62)
        .to(".pf-wheelglow", { opacity: 0.25, duration: 0.2 }, 0.85);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[280vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="pf-stage relative h-full w-full">
          {/* open engine bay still, dimmed as the schematic base */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="img/powerflow.webp" alt="911 rear engine bay" className="img-blend absolute inset-0 h-full w-full object-contain brightness-[0.5]" />

          {/* energy paths: engine (center) → PDK (below) → rear wheels (sides) */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="pfGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#2f7bff" stopOpacity="0" />
                <stop offset="0.5" stopColor="#8fd0ff" />
                <stop offset="1" stopColor="#2f7bff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="pf-path-1" d="M 640 330 C 620 430, 520 470, 400 505 S 240 540, 185 545"
              fill="none" stroke="url(#pfGrad)" strokeWidth="6" strokeLinecap="round"
              strokeDasharray="150 470" strokeDashoffset="620"
              style={{ filter: "drop-shadow(0 0 10px rgba(143,208,255,0.9))" }} />
            <path className="pf-path-2" d="M 640 330 C 660 430, 760 470, 880 505 S 1040 540, 1095 545"
              fill="none" stroke="url(#pfGrad)" strokeWidth="6" strokeLinecap="round"
              strokeDasharray="150 470" strokeDashoffset="620"
              style={{ filter: "drop-shadow(0 0 10px rgba(143,208,255,0.9))" }} />
            {/* PDK node */}
            <g className="pf-node" style={{ transformOrigin: "640px 400px" }}>
              <circle cx="640" cy="400" r="26" fill="none" stroke="#8fd0ff" strokeWidth="1.5" opacity="0.9" />
              <circle cx="640" cy="400" r="7" fill="#8fd0ff" />
            </g>
          </svg>

          {/* wheel hotspots */}
          <div className="pf-wheelglow glow-blob left-[6%] top-[64%] h-[18vh] w-[16vw] bg-[#2f7bff] opacity-0" />
          <div className="pf-wheelglow glow-blob right-[6%] top-[64%] h-[18vh] w-[16vw] bg-[#2f7bff] opacity-0" />

          <div className="pf-head pointer-events-none absolute left-[7vw] top-[12vh] z-10 max-w-[40ch]">
            <p className="kicker mb-3">04 — Power flow</p>
            <h2 className="display text-[clamp(30px,4.2vw,58px)]">PDK shifts without<br />interrupting the flow.</h2>
          </div>

          <div className="pf-pdk absolute bottom-[10vh] left-1/2 z-10 -translate-x-1/2 text-center">
            <div className="display text-[clamp(28px,3.6vw,52px)] text-[var(--sky-bright)]">8-speed PDK</div>
            <p className="mt-2 max-w-[44ch] text-[clamp(12px,1.1vw,15px)] text-[var(--text-dim)]">
              Porsche Doppelkupplung — two clutches trade gears in milliseconds, so torque never stops moving rearward.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
