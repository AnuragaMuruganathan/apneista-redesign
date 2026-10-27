import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { recurringEvents } from "@/content/events";
import { site } from "@/content/site";
import beach from "@/assets/images/training/boat.webp";

const amedFacts = [
  "Bali’s first freediving school",
  "Shore dives in calm 45 m water",
  "25 m pool, static pool & yoga shala",
  "Beachside classrooms & café",
];

/**
 * Two sections in one screen group: on tablet/desktop they share a single screen (events on top,
 * Amed below, the photo absorbing the rest). On phones each one is a full screen of its own.
 */
export function EventsAmed() {
  return (
    <div data-screen-group className="flex flex-col bg-foam text-ink md:min-h-(--screen)">
      <section id="events-preview" aria-labelledby="events-preview-title" className="fit md:min-h-0 md:flex-none md:py-[calc(var(--pad)*0.7)]">
        <div className="container-x gap-tight">
          <div className="flex flex-wrap items-end justify-between gap-tight">
            <h2 id="events-preview-title" data-reveal className="display h-md">
              Life at Blue Earth Village
            </h2>
            <Link data-reveal href="/events" className="link-arrow text-deep">
              All events <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="swipe min-h-[320px] flex-1 md:m-0 md:grid md:min-h-0 md:flex-none md:grid-cols-4 md:overflow-visible md:p-0">
            {recurringEvents.map((e) => (
              <li key={e.id} data-reveal className="flex w-[74%] flex-col sm:w-[46%] md:w-auto">
                <Link href={`/events#${e.id}`} className="group flex flex-1 flex-col">
                  <div className="relative min-h-[160px] flex-1 overflow-hidden rounded-(--radius) md:h-[clamp(100px,17vh,230px)] md:min-h-0 md:flex-none">
                    <Image
                      src={e.image}
                      alt={e.alt}
                      fill
                      sizes="(min-width: 768px) 25vw, 74vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-tight text-lg font-semibold">{e.name}</h3>
                  <p className="text-sm text-ink/60">{e.when}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="amed" aria-labelledby="amed-title" className="fit bg-mist md:min-h-0 md:flex-1 md:py-[calc(var(--pad)*0.7)]">
        <div className="container-x gap-tight md:grid md:grid-cols-12">
          <div data-reveal className="relative min-h-[200px] flex-1 overflow-hidden rounded-(--radius) md:col-span-7 md:min-h-[130px]">
            <Image
              src={beach}
              alt="Traditional jukung boat on the black-sand beach at Amed"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              placeholder="blur"
              className="scale-[1.1] object-cover"
              data-parallax
            />
          </div>
          <div className="flex flex-col justify-center gap-tight md:col-span-5">
            <h2 id="amed-title" data-reveal className="display h-md max-w-[16ch]">
              Our beachfront home in Amed
            </h2>
            <ul data-reveal className="grid gap-tight text-ink/75">
              {amedFacts.map((f) => (
                <li key={f} className="flex items-center gap-tight">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-deep" />
                  {f}
                </li>
              ))}
            </ul>
            <a data-reveal href={site.maps} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-1 self-start">
              <MapPin className="size-4" aria-hidden />
              Open in Maps
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
