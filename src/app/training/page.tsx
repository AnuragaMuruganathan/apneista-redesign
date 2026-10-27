import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Quote } from "lucide-react";
import { trainingGroup, boatDives, yoga } from "@/content/training";
import { site } from "@/content/site";
import { PageMotion } from "@/components/layout/PageMotion";
import { PageHero } from "@/components/layout/PageHero";
import { BookButton } from "@/components/booking/BookButton";
import heroImg from "@/assets/images/home/pillar-training.webp";
import heroMobile from "@/assets/images/home/pillar-training-m.webp";

export const metadata: Metadata = {
  title: "Freediving Training Group, Boat Dives & Yoga in Amed",
  description:
    "Daily 8AM freediving training group in Jemeluk Bay, depth-focused boat dives and yoga for freedivers at Blue Earth Village.",
};

export default function TrainingPage() {
  return (
    <PageMotion>
      <PageHero
        title="Keep diving"
        lede="Daily training, deep boat sessions and yoga built for freedivers."
        image={heroImg}
        mobileImage={heroMobile}
        alt="Freedivers resting on a buoy in Jemeluk Bay"
        imagePosition="50% 55%"
        links={[
          { label: "Training group", href: "#training-group" },
          { label: "Boat dives", href: "#boat-dives" },
          { label: "Yoga", href: "#yoga" },
        ]}
      />

      <section id="training-group" aria-labelledby="tg-title" className="fit bg-ocean">
        <div className="container-x">
          <div className="flex flex-1 flex-col gap-tight lg:grid lg:grid-cols-12">
            <div className="flex flex-col justify-center gap-tight lg:col-span-7">
              <div data-reveal>
                <p className="meta text-sky">{trainingGroup.when}</p>
                <h2 id="tg-title" className="display h-lg mt-1">
                  {trainingGroup.title}
                </h2>
                <p className="mt-tight max-w-[46ch] text-white/75 lg:text-lg">{trainingGroup.promise}</p>
              </div>

              <div data-reveal className="overflow-hidden rounded-(--radius) ring-1 ring-white/10">
                <table className="w-full text-left text-sm sm:text-base">
                  <caption className="sr-only">Training group packages</caption>
                  <thead className="bg-white/[0.06] text-xs tracking-wider text-white/60 uppercase">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Package</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Gear included</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Own gear</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trainingGroup.packages.map((p) => (
                      <tr key={p.name} className="border-t border-white/10">
                        <th scope="row" className="px-4 py-[clamp(7px,1.4vh,13px)] font-normal">{p.name}</th>
                        <td className="px-4 py-[clamp(7px,1.4vh,13px)] font-semibold sm:text-lg">{p.gear}</td>
                        <td className="px-4 py-[clamp(7px,1.4vh,13px)] text-white/80">{p.own}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul data-reveal className="grid grid-cols-2 gap-tight text-sm text-white/75">
                <li className="rounded-xl bg-white/[0.05] px-3 py-2.5 sm:px-4">
                  <span className="block font-semibold text-foam">{trainingGroup.eligibility}</span>
                  {trainingGroup.eligibilityNote}
                </li>
                <li className="rounded-xl bg-white/[0.05] px-3 py-2.5 sm:px-4">
                  <span className="block font-semibold text-foam">Safety assessment</span>
                  {trainingGroup.assessment}
                </li>
              </ul>

              <div data-reveal className="flex flex-wrap items-center gap-x-tight gap-y-tight">
                <BookButton interest="training-group">Join the group</BookButton>
                <p className="text-sm text-white/60 max-sm:hidden">{trainingGroup.packagesNote}</p>
              </div>
            </div>

            <div data-reveal className="relative min-h-[48vw] flex-1 overflow-hidden rounded-(--radius) lg:col-span-5 lg:min-h-0">
              <Image
                src={trainingGroup.image}
                alt={trainingGroup.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                placeholder="blur"
                className="scale-[1.1] object-cover object-[50%_35%]"
                data-parallax
              />
            </div>
          </div>
        </div>
      </section>

      <section id="boat-dives" aria-labelledby="bd-title" className="fit bg-mist text-ink">
        <div className="container-x">
          {/* Phones read title → photo → facts → quote; desktop puts the photo column on the left. */}
          <div className="flex flex-1 flex-col gap-tight lg:grid lg:grid-cols-12">
            <div className="flex flex-col gap-tight max-lg:contents lg:col-span-7">
              <div data-reveal className="relative order-2 min-h-[110px] flex-1 overflow-hidden rounded-(--radius) lg:order-none">
                <Image src={boatDives.image} alt={boatDives.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" placeholder="blur" className="object-cover" />
              </div>
              <dl data-reveal className="order-3 grid grid-cols-2 gap-tight sm:grid-cols-4 lg:order-none">
                {boatDives.facts.map((f) => (
                  <div key={f.k} className="rounded-xl bg-white px-3 py-2.5 sm:px-4">
                    <dt className="text-[13px] font-semibold tracking-wider text-ink/65 uppercase">{f.k}</dt>
                    <dd className="mt-0.5 text-sm font-semibold sm:text-base">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-center gap-tight max-lg:contents lg:col-span-5">
              <div data-reveal className="order-1 lg:order-none">
                <h2 id="bd-title" className="display h-lg">
                  {boatDives.title}
                </h2>
                <p className="mt-tight max-w-[38ch] text-ink/70 lg:text-lg">{boatDives.promise}</p>
                <p className="mt-1 text-sm text-ink/65">{boatDives.policy}</p>
              </div>

              <figure data-reveal className="order-4 flex gap-tight rounded-(--radius) bg-white p-4 sm:p-5 lg:order-none">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-full sm:size-20">
                  <Image src={boatDives.quoteImage} alt="" fill sizes="80px" className="object-cover object-[60%_20%]" />
                </div>
                <div>
                  <Quote className="size-5 text-deep" aria-hidden />
                  <blockquote className="mt-1 leading-snug sm:text-lg">{boatDives.quote}</blockquote>
                  <figcaption className="mt-tight text-sm text-ink/60">
                    <span className="font-semibold text-ink">{boatDives.quoteBy}</span> · {boatDives.quoteRole}
                  </figcaption>
                </div>
              </figure>
              <div data-reveal className="order-5 lg:order-none">
                <BookButton interest="boat-dives" className="btn btn-dark">
                  Book a boat dive
                </BookButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="yoga" aria-labelledby="yoga-title" className="fit bg-trench">
        <div className="container-x">
          <div className="flex flex-1 flex-col gap-tight lg:grid lg:grid-cols-12">
            <div className="flex flex-col gap-tight lg:col-span-5">
              <div data-reveal>
                <h2 id="yoga-title" className="display h-lg max-w-[12ch]">
                  {yoga.title}
                </h2>
                <p className="mt-tight max-w-[38ch] text-white/75 lg:text-lg">{yoga.promise}</p>
              </div>
              <div data-reveal className="relative hidden flex-1 overflow-hidden rounded-(--radius) lg:block">
                <Image src={yoga.image} alt={yoga.alt} fill sizes="40vw" placeholder="blur" className="scale-[1.1] object-cover" data-parallax />
              </div>
              <a data-reveal href={site.blueEarth} target="_blank" rel="noopener noreferrer" className="btn btn-ghost self-start">
                Yoga schedule <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>

            <ul className="grid min-h-[360px] flex-1 grid-cols-2 grid-rows-2 gap-tight lg:col-span-7">
              {yoga.pillars.map((p) => (
                <li key={p.name} data-reveal className="relative isolate flex flex-col justify-end overflow-hidden rounded-(--radius) p-[clamp(12px,1.8vw,24px)]">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, 50vw"
                    placeholder="blur"
                    className="-z-10 object-cover"
                  />
                  <div aria-hidden className="absolute inset-0 -z-10 scrim-b" />
                  <h3 className="text-lg font-semibold sm:text-xl">{p.name}</h3>
                  <p className="mt-1 text-sm leading-snug text-white/80">{p.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
