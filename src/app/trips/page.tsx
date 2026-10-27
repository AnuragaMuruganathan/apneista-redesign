import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { trips, mantaDetail, libertyDetail, liveaboardDetail } from "@/content/trips";
import { site } from "@/content/site";
import { PageMotion } from "@/components/layout/PageMotion";
import { PageHero } from "@/components/layout/PageHero";
import { BookButton } from "@/components/booking/BookButton";
import heroImg from "@/assets/images/trips/liveaboard.webp";
import heroMobile from "@/assets/images/trips/liveaboard-m.webp";

export const metadata: Metadata = {
  title: "Freediving Trips · Mantas, Liberty Wreck & Raja Ampat",
  description:
    "All-inclusive freediving trips from Amed: manta rays at Nusa Penida, the USAT Liberty wreck in Tulamben and liveaboards in Raja Ampat.",
};

const [mantas, liberty, liveaboard] = trips;

export default function TripsPage() {
  return (
    <PageMotion>
      <PageHero
        title="Freediving adventures"
        lede="Indonesia’s best freediving spots, stress-free. Transport, boats and guides included."
        image={heroImg}
        mobileImage={heroMobile}
        alt="Freediver swimming over a sunlit reef"
        links={trips.map((t) => ({ label: t.name, href: `#${t.id}` }))}
      />

      <section id={mantas.id} aria-labelledby="mantas-title" className="fit bg-ocean">
        <div className="container-x">
          <div className="flex flex-1 flex-col gap-tight lg:grid lg:grid-cols-12">
            <div className="order-last grid min-h-[56vw] flex-1 grid-cols-5 gap-tight lg:order-none lg:col-span-7 lg:min-h-0">
              <div data-reveal className="relative col-span-3 overflow-hidden rounded-(--radius)">
                <Image src={mantas.image} alt={mantas.alt} fill sizes="(min-width: 1024px) 35vw, 60vw" placeholder="blur" className="scale-[1.1] object-cover" data-parallax />
              </div>
              <div data-reveal className="relative col-span-2 overflow-hidden rounded-(--radius)">
                <Image src={mantaDetail.image} alt={mantaDetail.alt} fill sizes="(min-width: 1024px) 24vw, 40vw" placeholder="blur" className="object-cover" />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-xs backdrop-blur-md max-sm:hidden">{mantaDetail.credit}</span>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-tight lg:col-span-5">
              <div data-reveal>
                <p className="meta text-sky">{mantas.place}</p>
                <h2 id="mantas-title" className="display h-lg mt-1">
                  {mantas.name}
                </h2>
                <p className="mt-tight text-white/75 lg:text-lg">Speedboat from Padangbai, along the Penida coast. {mantas.promise}</p>
              </div>
              <ul data-reveal className="grid gap-tight">
                {mantaDetail.includes.map((i) => (
                  <li key={i} className="flex gap-tight">
                    <Check className="mt-1 size-4 shrink-0 text-sky" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
              <p data-reveal className="text-sm text-white/60">
                No certification needed. {mantaDetail.needs}.
              </p>
              <div data-reveal>
                <BookButton interest={mantas.id}>Book the manta trip</BookButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id={liberty.id} aria-labelledby="liberty-title" className="fit bg-mist text-ink">
        <div className="container-x">
          <div className="flex flex-1 flex-col gap-tight lg:grid lg:grid-cols-12">
            <div className="flex flex-col gap-tight max-lg:contents lg:col-span-5">
              <div data-reveal className="order-1 lg:order-none">
                <p className="meta text-deep">{liberty.place}</p>
                <h2 id="liberty-title" className="display h-lg mt-1">
                  {liberty.name}
                </h2>
                <p className="mt-tight text-ink/70 lg:text-lg">Jemeluk Bay is the classroom; the Liberty is the playground. {liberty.promise}</p>
              </div>
              {/* The zone maps are watermarked illustrations: crops of them read as noise, so the
                  zones are described in text and the full map is shown whole beside them. */}
              <ul className="swipe order-3 lg:order-none lg:m-0 lg:grid lg:overflow-visible lg:p-0">
                {libertyDetail.zones.map((z) => (
                  <li key={z.id} data-reveal className="flex w-[72%] flex-col rounded-(--radius) bg-white p-[clamp(12px,1.6vw,20px)] sm:w-[44%] lg:w-auto">
                    <div className="flex flex-wrap items-baseline justify-between gap-tight">
                      <h3 className="text-lg font-semibold">{z.name}</h3>
                      <span className="rounded-full bg-deep px-2.5 py-0.5 text-sm font-semibold text-foam">{z.depth}</span>
                    </div>
                    <p className="mt-1 text-sm text-ink/70">{z.line}</p>
                  </li>
                ))}
              </ul>
              <div data-reveal className="order-4 flex flex-wrap items-center gap-x-tight gap-y-tight lg:order-none">
                <BookButton interest={liberty.id} className="btn btn-dark">
                  Book the wreck
                </BookButton>
                <p className="text-sm text-ink/65 max-sm:hidden">Maps by Mike Van de Ven, made with our community.</p>
              </div>
            </div>

            <div data-reveal className="relative order-2 aspect-[3/2] overflow-hidden rounded-(--radius) lg:order-none lg:col-span-7 lg:self-center">
              <Image src={libertyDetail.map} alt={libertyDetail.mapAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" placeholder="blur" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section id={liveaboard.id} aria-labelledby="la-title" className="fit bg-trench">
        <div className="container-x gap-tight">
          <div className="flex flex-wrap items-end justify-between gap-x-tight gap-y-tight">
            <div data-reveal>
              <p className="meta text-sky">{liveaboard.place}</p>
              <h2 id="la-title" className="display h-lg mt-1">
                Freediving liveaboards
              </h2>
              <p className="mt-tight max-w-[44ch] text-white/75 lg:text-lg">A week aboard with like-minded divers: paradise above and below.</p>
            </div>
            <div data-reveal className="flex flex-wrap gap-tight">
              <BookButton interest={liveaboard.id}>Ask about dates</BookButton>
              <a href={site.aboveBelow} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Above Below <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="swipe min-h-[300px] flex-1 md:m-0 md:grid md:grid-cols-3 md:overflow-visible md:p-0">
            {liveaboardDetail.options.map((o) => (
              <article key={o.name} data-reveal className="group relative isolate flex w-[82%] flex-col justify-end overflow-hidden rounded-(--radius) p-6 md:w-auto">
                <Image src={o.image} alt={o.alt} fill sizes="(min-width: 768px) 33vw, 82vw" placeholder="blur" className="-z-10 object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 -z-10 scrim-b" />
                <h3 className="h-md font-light">{o.name}</h3>
                <p className="mt-tight text-white/80">{o.line}</p>
              </article>
            ))}
            <article data-reveal className="group relative isolate flex w-[82%] flex-col justify-end overflow-hidden rounded-(--radius) p-6 md:w-auto">
              <Image src={liveaboardDetail.boat} alt={liveaboardDetail.boatAlt} fill sizes="(min-width: 768px) 33vw, 82vw" placeholder="blur" className="-z-10 object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 -z-10 scrim-b" />
              <h3 className="h-md font-light">{liveaboardDetail.boatName}</h3>
              <p className="mt-tight text-white/80">{liveaboardDetail.boatLine}</p>
            </article>
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
