import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { recurringEvents, deepWeek, datedEvents } from "@/content/events";
import { site } from "@/content/site";
import { PageMotion } from "@/components/layout/PageMotion";
import { PageHero } from "@/components/layout/PageHero";
import { UpcomingEvents } from "@/components/events/UpcomingEvents";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import heroImg from "@/assets/images/training/shala.webp";
import heroMobile from "@/assets/images/training/shala-m.webp";

export const metadata: Metadata = {
  title: "Events · Yoga, Sunset Dance, Breathwork & Deep Week",
  description: "Daily yoga, Saturday sunset dance, Breath Space, Beyond Breathwork and Deep Week at Blue Earth Village, Amed.",
};

export default function EventsPage() {
  return (
    <PageMotion>
      <PageHero
        title="Life at Blue Earth Village"
        lede="Yoga, breath and dance every week, and a community that shows up for it."
        image={heroImg}
        mobileImage={heroMobile}
        alt="Yoga shala open to the jungle and Mount Agung"
        imagePosition="50% 70%"
      />

      <section aria-labelledby="weekly-title" className="fit bg-foam text-ink">
        <div className="container-x gap-tight">
          <div className="flex flex-col items-start gap-y-tight lg:flex-row lg:items-end lg:justify-between lg:gap-x-tight">
            <h2 id="weekly-title" data-reveal className="display h-lg">
              Every week
            </h2>
            <p data-reveal className="max-w-[40ch] text-ink/65">
              Drop in at Blue Earth Village. No experience needed.
            </p>
          </div>
          <UpcomingEvents events={datedEvents} />
          <ul className="swipe min-h-[380px] flex-1 lg:m-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:p-0">
            {recurringEvents.map((e) => (
              <li key={e.id} id={e.id} data-reveal className="flex w-[76%] scroll-mt-4 flex-col overflow-hidden rounded-(--radius) bg-mist sm:w-[44%] lg:w-auto">
                <div className="relative min-h-[150px] flex-1">
                  <Image src={e.image} alt={e.alt} fill sizes="(min-width: 1024px) 25vw, 76vw" placeholder="blur" className="object-cover" />
                  {e.price && (
                    <span className="absolute top-3 right-3 rounded-full bg-foam px-3 py-1 text-sm font-semibold text-ink">{e.price}</span>
                  )}
                </div>
                <div className="flex flex-col gap-1 p-[clamp(14px,1.6vw,20px)]">
                  <p className="text-sm font-semibold text-deep">{e.when}</p>
                  <h3 className="text-xl font-semibold">{e.name}</h3>
                  <p className="text-ink/70">{e.line}</p>
                  <p className="pt-1 text-sm text-ink/65">{e.where}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="deep-week" aria-labelledby="dw-title" className="relative isolate flex min-h-(--screen) items-end overflow-hidden bg-ocean">
        <Image src={deepWeek.image} alt={deepWeek.alt} fill sizes="100vw" placeholder="blur" className="-z-10 scale-[1.1] object-cover" data-parallax />
        <div aria-hidden className="absolute inset-0 -z-10 scrim-b" />
        <div aria-hidden className="absolute inset-0 -z-10 scrim-l opacity-60" />
        <div className="container-x flex flex-wrap items-end justify-between gap-tight py-(--pad)">
          <div data-reveal>
            <h2 id="dw-title" className="display h-xl">
              {deepWeek.name}
            </h2>
            <p className="lede mt-tight max-w-[40ch] text-white/80">{deepWeek.line}</p>
          </div>
          <a data-reveal href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            <InstagramIcon className="size-5" />
            {deepWeek.status}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </section>
    </PageMotion>
  );
}
