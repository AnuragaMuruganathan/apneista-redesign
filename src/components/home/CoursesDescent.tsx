"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { courses } from "@/content/courses";
import { BookButton } from "@/components/booking/BookButton";
import { gsap, MQ, navHeight, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToY, settleHash } from "@/lib/scroll";

const STEP_VH = 0.5; // scroll distance per course while pinned: the whole run stays under two screens

/**
 * "The Descent": on desktop the section pins below the header and each course surfaces in turn
 * while the background deepens from ocean to abyss. Reduced motion → plain tabs. Mobile → stacked cards.
 */
export function CoursesDescent() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const last = courses.length - 1;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        trigger.current = ScrollTrigger.create({
          trigger: stage.current,
          pin: true,
          start: () => `top ${navHeight()}`,
          end: () => `+=${window.innerHeight * STEP_VH * last}`,
          invalidateOnRefresh: true,
          snap: { snapTo: 1 / last, duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: "power2.inOut" },
          onUpdate: (self) => setActive(Math.round(self.progress * last)),
        });
        const raf = requestAnimationFrame(settleHash);
        return () => {
          cancelAnimationFrame(raf);
          trigger.current = null;
        };
      });
    },
    { scope: root },
  );

  const goTo = (i: number) => {
    const st = trigger.current;
    if (st) scrollToY(st.start + ((st.end - st.start) * i) / last);
    else setActive(i);
  };

  return (
    <section
      ref={root}
      id="courses"
      aria-label="Freediving courses"
      className="relative bg-gradient-to-b from-ocean via-[#041a30] to-abyss"
    >
      <div ref={stage} className="container-x flex min-h-(--screen) flex-col py-(--pad) lg:grid lg:h-(--screen) lg:min-h-0 lg:grid-cols-12 lg:gap-x-tight">
        <div className="flex flex-col lg:col-span-4">
          <h2 data-reveal className="display h-lg max-w-[12ch]">
            From first breath to instructor
          </h2>

          <ol className="mt-auto hidden lg:block" aria-label="Course levels">
            {courses.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={active === i ? "step" : undefined}
                  className="group grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-tight border-t border-white/10 py-[clamp(8px,1.6vh,14px)] text-left transition-colors"
                >
                  <span className={`text-lg transition-colors ${active === i ? "font-semibold text-foam" : "text-white/70 group-hover:text-foam"}`}>
                    {c.name} <span className="font-normal text-white/60">· {c.title}</span>
                  </span>
                  <span className={`text-sm transition-colors ${active === i ? "text-white/80" : "text-white/60"}`}>{c.duration}</span>
                </button>
              </li>
            ))}
          </ol>

          <Link href="/courses" className="link-arrow self-start text-sky lg:mt-tight">
            Compare every course <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <div className="swipe mt-tight min-h-[440px] flex-1 lg:relative lg:col-span-8 lg:m-0 lg:block lg:min-h-0 lg:overflow-visible lg:p-0">
          {courses.map((c, i) => (
            <article
              key={c.id}
              data-active={active === i}
              aria-labelledby={`descent-${c.id}`}
              className="descent-panel flex w-[84%] flex-col overflow-hidden rounded-(--radius) bg-white/[0.04] ring-1 ring-white/10 sm:w-[58%] md:w-[44%] lg:grid lg:w-auto lg:grid-cols-2"
            >
              <div className="relative min-h-[110px] flex-1 overflow-hidden lg:min-h-0">
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  placeholder="blur"
                  className="descent-img object-cover"
                />
              </div>

              <div className="descent-copy flex flex-col gap-tight p-[clamp(16px,2.4vw,36px)]">
                <div>
                  <p className="meta text-sky">{c.name}</p>
                  <h3 id={`descent-${c.id}`} className="h-md mt-1 font-light">
                    {c.title}
                  </h3>
                </div>
                <p className="text-sm text-white/75 lg:text-base">{c.promise}</p>
                <dl className="flex flex-wrap gap-tight text-sm">
                  <div className="rounded-full border border-white/15 px-3 py-1">
                    <dt className="sr-only">Duration</dt>
                    <dd>{c.duration}</dd>
                  </div>
                  <div className="rounded-full bg-foam px-3 py-1 font-semibold text-abyss">
                    <dt className="sr-only">Price</dt>
                    <dd>{c.price}</dd>
                  </div>
                </dl>
                <ul className="grid gap-tight text-sm text-white/80">
                  {/* Three highlights here; the full list lives on /courses. */}
                  {c.includes.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-tight">
                      <Check className="mt-0.5 size-4 shrink-0 text-sky" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-tight pt-1">
                  <BookButton interest={c.id} className="btn btn-light min-h-11 px-5 text-sm">
                    Book {c.name}
                  </BookButton>
                  <Link href={`/courses#${c.id}`} className="link-arrow px-2 text-sm">
                    Details <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
