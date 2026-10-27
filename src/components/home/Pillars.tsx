import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
// None of these photos appear elsewhere on the home page.
import courses from "@/assets/images/home/promo-frothlab.webp";
import trips from "@/assets/images/home/pillar-trips.webp";
import training from "@/assets/images/home/pillar-training.webp";
import events from "@/assets/images/training/shala.webp";

type Tile = {
  title: string;
  line: string;
  href: string;
  cta: string;
  image: StaticImageData;
  alt: string;
  className: string;
  sizes: string;
  /** Quarter-width tiles: too narrow for the line until xl. */
  compact?: boolean;
  position?: string;
};

const tiles: Tile[] = [
  {
    title: "Courses",
    line: "Personal courses from first breath to instructor.",
    href: "/courses",
    cta: "See courses",
    image: courses,
    alt: "Freediver sitting cross-legged on the seabed in meditation",
    className: "md:col-span-2 md:row-span-2",
    sizes: "(min-width: 768px) 50vw, 100vw",
  },
  {
    title: "Trips",
    line: "Mantas, the Liberty wreck and Raja Ampat.",
    href: "/trips",
    cta: "See trips",
    image: trips,
    alt: "Freediver gliding past manta rays",
    className: "md:col-span-2",
    sizes: "(min-width: 768px) 50vw, 100vw",
    position: "65% 50%",
  },
  {
    title: "Training",
    line: "Daily group sessions and boat dives.",
    href: "/training",
    cta: "Join the group",
    image: training,
    alt: "Freedivers resting on a buoy in Jemeluk Bay",
    className: "",
    sizes: "(min-width: 768px) 25vw, 100vw",
    compact: true,
  },
  {
    title: "Events",
    line: "Yoga, sunset dance and Deep Week.",
    href: "/events",
    cta: "What’s on",
    image: events,
    alt: "Yoga shala open to the jungle and Mount Agung",
    className: "",
    sizes: "(min-width: 768px) 25vw, 100vw",
    compact: true,
  },
];

export function Pillars() {
  return (
    <section id="explore" className="fit bg-ocean">
      <div className="container-x gap-tight">
        <div className="flex flex-col items-start gap-y-tight lg:flex-row lg:items-end lg:justify-between lg:gap-x-tight">
          <h2 data-reveal className="display h-lg max-w-[14ch]">
            Four ways into the blue
          </h2>
          <p data-reveal className="lede max-w-[36ch] text-white/70">
            Small groups, beachside classrooms and a community that dives together.
          </p>
        </div>

        <div className="grid min-h-[300px] flex-1 grid-cols-2 grid-rows-2 gap-tight md:grid-cols-4">
          {tiles.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              data-reveal
              className={`group relative isolate flex min-h-[140px] flex-col justify-end overflow-hidden rounded-(--radius) p-[clamp(14px,2.2vw,28px)] ${t.className}`}
            >
              <Image
                src={t.image}
                alt={t.alt}
                fill
                sizes={t.sizes}
                placeholder="blur"
                className="-z-10 object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-[1.06]"
                style={t.position ? { objectPosition: t.position } : undefined}
              />
              <div aria-hidden className="absolute inset-0 -z-10 scrim-b" />
              <div className="flex items-end justify-between gap-tight">
                <div>
                  <h3 className="h-md font-light">{t.title}</h3>
                  <p className={`mt-tight max-w-[34ch] text-sm text-white/80 max-sm:hidden sm:text-base ${t.compact ? "max-xl:hidden" : ""}`}>
                    {t.line}
                  </p>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/40 max-sm:hidden transition-colors duration-300 group-hover:border-foam group-hover:bg-foam group-hover:text-abyss">
                  <ArrowUpRight className="size-5" aria-hidden />
                  <span className="sr-only">{t.cta}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
