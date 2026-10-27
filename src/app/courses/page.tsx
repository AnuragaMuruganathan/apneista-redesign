import type { Metadata } from "next";
import Image from "next/image";
import { Check, ChevronDown } from "lucide-react";
import { courses, type Course } from "@/content/courses";
import { PageMotion } from "@/components/layout/PageMotion";
import { PageHero } from "@/components/layout/PageHero";
import { BookButton } from "@/components/booking/BookButton";
import heroImg from "@/assets/images/home/promo-frothlab.webp";
import heroMobile from "@/assets/images/home/promo-frothlab-m.webp";

export const metadata: Metadata = {
  title: "Freediving Courses in Amed, Bali · Beginner to Instructor",
  description:
    "Level 1 (2 days), Level 2 (3 days), Level 3, Masters and Molchanovs Instructor training. Small groups and a beachside classroom in Amed, Bali.",
};

// Each level sits a little deeper than the last.
const depthBg = ["bg-ocean", "bg-[#072b4d]", "bg-[#041a30]", "bg-trench", "bg-abyss"];

function Schedule({ schedule }: { schedule: NonNullable<Course["schedule"]> }) {
  return (
    <ol className="grid gap-tight">
      {schedule.map((d) => (
        <li key={d.day} className="grid grid-cols-[3.5rem_1fr] gap-tight border-t border-white/10 pt-2">
          <span className="font-semibold text-sky">{d.day}</span>
          <span className="text-sm text-white/75">{d.items.join(" · ")}</span>
        </li>
      ))}
    </ol>
  );
}

export default function CoursesPage() {
  return (
    <PageMotion>
      <PageHero
        title="Freediving courses"
        lede="Personal, non-competitive courses that balance the science and the art of freediving."
        image={heroImg}
        mobileImage={heroMobile}
        alt="Freediver sitting cross-legged on the seabed in meditation"
        imagePosition="50% 60%"
        links={courses.map((c) => ({ label: c.name, href: `#${c.id}` }))}
      />

      {courses.map((c, i) => (
        <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className={`fit ${depthBg[i]}`}>
          <div className="container-x">
            <div className="flex flex-1 flex-col gap-tight lg:grid lg:grid-cols-12">
              <div
                data-reveal
                className={`relative order-last min-h-[48vw] flex-1 overflow-hidden rounded-(--radius) lg:col-span-5 lg:min-h-0 ${i % 2 ? "lg:order-last" : "lg:order-none"}`}
              >
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  placeholder="blur"
                  className="scale-[1.1] object-cover"
                  data-parallax
                />
              </div>

              <div className="flex flex-col justify-center gap-tight lg:col-span-7">
                <div data-reveal>
                  <p className="meta text-sky">{c.name}</p>
                  <h2 id={`${c.id}-title`} className="display h-lg mt-1">
                    {c.title}
                  </h2>
                  <p className="mt-tight max-w-[48ch] text-white/75 lg:text-lg">{c.promise}</p>
                </div>

                <dl data-reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-(--radius) bg-white/10 sm:grid-cols-3">
                  {[
                    ["Duration", c.duration],
                    ["Price", c.price],
                    ["For", c.forWho],
                  ].map(([k, v]) => (
                    <div key={k} className={`bg-trench/70 px-4 py-2.5 ${k === "For" ? "col-span-2 sm:col-span-1" : ""}`}>
                      <dt className="text-xs font-semibold tracking-wider text-white/65 uppercase">{k}</dt>
                      <dd className="mt-0.5 text-sm font-semibold sm:text-base">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div data-reveal className={`grid gap-tight ${c.schedule ? "md:grid-cols-2" : ""}`}>
                  <div>
                    <h3 className="text-xs font-semibold tracking-wider text-white/65 uppercase">What’s included</h3>
                    <ul className="mt-tight grid gap-tight text-sm sm:text-base">
                      {c.includes.map((item) => (
                        <li key={item} className="flex gap-tight">
                          <Check className="mt-1 size-4 shrink-0 text-sky" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {c.schedule && (
                    <>
                      <div className="hidden md:block">
                        <h3 className="mb-tight text-xs font-semibold tracking-wider text-white/65 uppercase">Schedule · 8:30AM–5PM</h3>
                        <Schedule schedule={c.schedule} />
                      </div>
                      <details className="group md:hidden">
                        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-xl bg-white/[0.06] px-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                          Day-by-day schedule
                          <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
                        </summary>
                        <div className="pt-2">
                          <Schedule schedule={c.schedule} />
                        </div>
                      </details>
                    </>
                  )}
                </div>

                <div data-reveal>
                  <BookButton interest={c.id}>Book {c.name}</BookButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </PageMotion>
  );
}
