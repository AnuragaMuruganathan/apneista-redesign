"use client";

import { useRef } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Wraps each route's <main>. Drives three page-wide behaviours declared with data attributes:
 * - data-intro:    above-the-fold elements that rise in on load
 * - data-reveal:   elements that fade up as they enter the viewport
 * - data-parallax: images that drift slightly inside their (overflow-hidden) frame
 */
export function PageMotion({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const intro = gsap.utils.toArray<HTMLElement>("[data-intro]", ref.current);
        if (intro.length) {
          gsap.fromTo(
            intro,
            { autoAlpha: 0, y: 32 },
            { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.09, delay: 0.1 },
          );
        }

        const reveal = gsap.utils
          .toArray<HTMLElement>("[data-reveal]", ref.current)
          .filter((el) => !ScrollTrigger.isInViewport(el, 0.1));
        if (reveal.length) {
          gsap.set(reveal, { autoAlpha: 0, y: 36 });
          ScrollTrigger.batch(reveal, {
            // Sections fit the screen exactly, so CTAs often sit at its very bottom edge:
            // reveal as soon as an element enters, or it would stay hidden on a perfectly aligned screen.
            start: "top bottom-=8",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.08, overwrite: true }),
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-parallax]", ref.current).forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <main ref={ref} className={className}>
      {children}
    </main>
  );
}
