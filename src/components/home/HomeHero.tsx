import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { site, stats } from "@/content/site";
import { BookButton } from "@/components/booking/BookButton";
import { HeroImage } from "@/components/ui/HeroImage";
import { SocialLinks } from "@/components/ui/SocialIcons";
import hero from "@/assets/images/home/hero-descent.webp";
import heroMobile from "@/assets/images/home/hero-descent-m.webp";

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-(--screen) flex-col overflow-hidden bg-ocean">
      <HeroImage
        src={hero}
        mobile={heroMobile}
        alt="Two freedivers descending a line toward the sunlit surface"
        className="scale-[1.08] object-cover"
        objectPosition="50% 0%"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-trench from-5% via-trench/30 via-45% to-transparent to-80%" />
      <div aria-hidden className="absolute inset-0 -z-10 scrim-l opacity-45" />

      <div className="container-x flex flex-1 flex-col justify-end pb-[clamp(24px,5vh,56px)]">
        <h1 data-intro className="display h-xl max-w-[12ch]">
          {site.tagline}
        </h1>
        <p data-intro className="lede mt-tight max-w-[42ch] text-white/80">
          {site.intro}
        </p>
        <div data-intro className="mt-tight flex flex-wrap gap-tight">
          <BookButton>Book a course</BookButton>
          <Link href="/courses" className="btn btn-ghost">
            Explore courses
          </Link>
        </div>
      </div>

      <div data-intro className="border-t border-white/15 bg-trench/40 backdrop-blur-md">
        <div className="container-x flex items-center justify-between gap-tight">
          <dl className="grid flex-1 grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse gap-0.5 py-4 md:py-5 ${i % 2 ? "pl-5 md:pl-8" : ""} ${i > 1 ? "max-md:border-t max-md:border-white/10" : ""} ${i > 0 ? "md:border-l md:border-white/10 md:pl-8" : ""}`}
              >
                <dt className="text-xs font-semibold tracking-[0.08em] text-white/60 uppercase">{s.label}</dt>
                <dd className="text-[clamp(1.6rem,2.6vw,2.4rem)] leading-none font-light tabular-nums">
                  {s.value.toLocaleString("en-US")}
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
          <div className="hidden items-center gap-tight xl:flex">
            <SocialLinks />
            <a href="#explore" className="grid size-11 place-items-center rounded-full bg-foam text-abyss" aria-label="Scroll to explore">
              <ArrowDown className="size-5 motion-safe:animate-bounce" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
