"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { trips } from "@/content/trips";
import { BookButton } from "@/components/booking/BookButton";
import { gsap, MQ, navHeight, useGSAP } from "@/lib/gsap";
import { settleHash } from "@/lib/scroll";

/** Desktop: the trips slide past horizontally while the section is pinned. Elsewhere: stacked panels. */
export function TripsReel() {
  const root = useRef<HTMLElement>(null);
  const pinEl = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        const distance = () => (track.current?.scrollWidth ?? 0) - window.innerWidth;
        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl.current,
            pin: true,
            start: () => `top ${navHeight()}`,
            end: () => `+=${distance()}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-trip-img]", track.current).forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
        const raf = requestAnimationFrame(settleHash);
        return () => cancelAnimationFrame(raf);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="trips"
      aria-label="Freediving trips"
      className="relative flex min-h-(--screen) flex-col bg-abyss py-(--pad) lg:motion-safe:block lg:motion-safe:min-h-0 lg:motion-safe:py-0"
    >
      {/* Swipe mode (mobile, tablet, reduced motion): intro above a one-screen row of trips. */}
      <div className="container-x flex flex-col items-start gap-y-tight pb-tight lg:motion-safe:hidden">
        <TripsIntro />
      </div>

      <div
        ref={pinEl}
        className="container-x flex flex-1 flex-col lg:motion-safe:block lg:motion-safe:h-(--screen) lg:motion-safe:max-w-none lg:motion-safe:overflow-hidden lg:motion-safe:px-0"
      >
        <div
          ref={track}
          className="swipe min-h-[340px] flex-1 lg:motion-safe:m-0 lg:motion-safe:h-full lg:motion-safe:w-max lg:motion-safe:snap-none lg:motion-safe:overflow-visible lg:motion-safe:py-3 lg:motion-safe:pr-0 lg:motion-safe:pl-(--gutter)"
        >
          {/* Pinned mode: the intro rides along as the first panel. */}
          <div className="hidden flex-col justify-center gap-tight pr-tight lg:motion-safe:flex lg:motion-safe:w-[min(36vw,560px)]">
            <TripsIntro stacked />
          </div>

          {trips.map((t, i) => (
            <article
              key={t.id}
              aria-labelledby={`trip-${t.id}`}
              className={`relative isolate flex w-[86%] flex-col justify-end overflow-hidden rounded-(--radius) p-[clamp(18px,2.4vw,32px)] sm:w-[68%] lg:motion-safe:p-12 md:w-[56%] lg:w-[44%] lg:motion-safe:w-[min(74vw,1180px)] ${i === trips.length - 1 ? "lg:motion-safe:mr-(--gutter)" : ""}`}
            >
              <Image
                src={t.image}
                alt={t.alt}
                fill
                sizes="(min-width: 1024px) 75vw, 86vw"
                placeholder="blur"
                className="-z-10 scale-[1.18] object-cover"
                data-trip-img
              />
              <div aria-hidden className="absolute inset-0 -z-10 scrim-b" />
              <div aria-hidden className="absolute inset-0 -z-10 scrim-l opacity-70" />

              <p className="meta text-sky">{t.place}</p>
              <h3 id={`trip-${t.id}`} className="display h-lg mt-tight max-w-[14ch] lg:motion-reduce:h-md">
                {t.name}
              </h3>
              <p className="lede mt-tight max-w-[38ch] text-white/80">{t.promise}</p>
              {/* Two facts fit any card; the rest are on /trips. */}
              <ul className="mt-tight flex flex-wrap gap-tight">
                {t.facts.slice(0, 2).map((f) => (
                  <li key={f} className="rounded-full border border-white/25 bg-black/25 px-3 py-1 text-sm backdrop-blur-md">
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-tight flex flex-wrap items-center gap-tight">
                <BookButton interest={t.id}>Book this trip</BookButton>
                <Link href={`/trips#${t.id}`} className="link-arrow px-2">
                  Details <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TripsIntro({ stacked = false }: { stacked?: boolean }) {
  return (
    <>
      <h2 data-reveal className={`display h-lg ${stacked ? "max-w-[10ch]" : ""}`}>
        Beyond the bay
      </h2>
      <div data-reveal className={`flex flex-col items-start gap-1 ${stacked ? "gap-tight" : "max-w-[36ch]"}`}>
        <p className={stacked ? "lede max-w-[34ch] text-white/70" : "text-white/70"}>
          All-inclusive trips with boats, gear and guides who freedive.
        </p>
        <Link href="/trips" className="link-arrow text-sky">
          All trips <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </>
  );
}
