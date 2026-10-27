"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * The descent meter lives inside the header: a hairline along its bottom edge fills as you scroll.
 * No changing digits: nothing counts while the page and its images move.
 */
export function DepthGauge() {
  const bar = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const set = (p: number) => bar.current?.style.setProperty("transform", `scaleX(${p.toFixed(4)})`);
      set(0);
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => set(self.progress) });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-white/10">
      <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-sky" />
    </span>
  );
}
