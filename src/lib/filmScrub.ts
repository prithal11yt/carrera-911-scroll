"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared helper for pinned film sections: creates the section's master
 * scrubbed timeline and inserts the frame-sequence tween at position 0.
 * Sections chain their overlay animations onto the returned timeline so
 * everything lives on ONE scroll-driven timeline per section.
 */
export function filmScrubTimeline(opts: {
  trigger: HTMLElement | null;
  draw: (canvas: HTMLCanvasElement | null, p: number) => void;
  canvas: () => HTMLCanvasElement | null;
  from?: number;
  to?: number;
  scrub?: number;
}) {
  const { trigger, draw, canvas, from = 0, to = 1, scrub = 0.5 } = opts;
  const playhead = { p: from };
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: "top top",
      end: "bottom bottom",
      scrub,
    },
  });
  tl.to(playhead, {
    p: to,
    ease: "none",
    duration: 1,
    onUpdate: () => draw(canvas(), playhead.p),
  }, 0);
  return tl;
}
