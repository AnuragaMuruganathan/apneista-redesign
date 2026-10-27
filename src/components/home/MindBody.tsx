import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Ship } from "lucide-react";
import { trainingGroup, boatDives, yoga } from "@/content/training";
import { VideoReel } from "@/components/ui/VideoReel";

export function TrainBay() {
  return (
    <section id="train" aria-labelledby="train-title" className="fit bg-mist text-ink">
      <div className="container-x">
        <div className="flex flex-1 flex-col gap-tight lg:grid lg:grid-cols-12">
          <div className="flex flex-col justify-center gap-tight lg:col-span-6">
            <h2 id="train-title" data-reveal className="display h-lg">
              Train in the bay.
            </h2>
            <p data-reveal className="max-w-[44ch] text-ink/70">
              {trainingGroup.promise}
            </p>

            <div data-reveal className="rounded-(--radius) bg-white p-[clamp(14px,2vw,24px)]">
              <div className="flex flex-wrap items-baseline justify-between gap-tight">
                <h3 className="text-lg font-semibold">{trainingGroup.title}</h3>
                <p className="text-sm font-semibold text-deep">{trainingGroup.when}</p>
              </div>
              <table className="mt-tight w-full text-sm">
                <caption className="sr-only">Training group prices</caption>
                <thead>
                  <tr className="text-left text-xs tracking-wider text-ink/65 uppercase">
                    <th scope="col" className="pb-1.5 font-semibold">Package</th>
                    <th scope="col" className="pb-1.5 font-semibold">With gear</th>
                    <th scope="col" className="pb-1.5 font-semibold">Own gear</th>
                  </tr>
                </thead>
                <tbody>
                  {trainingGroup.packages.map((p) => (
                    <tr key={p.name} className="border-t border-ink/10">
                      <th scope="row" className="py-[clamp(5px,1vh,9px)] text-left font-normal">{p.name}</th>
                      <td className="py-[clamp(5px,1vh,9px)] font-semibold">{p.gear}</td>
                      <td className="py-[clamp(5px,1vh,9px)]">{p.own}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-tight text-xs text-ink/65">{trainingGroup.eligibility}</p>
            </div>

            <div data-reveal className="flex items-start gap-tight">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-deep text-foam">
                <Ship className="size-5" aria-hidden />
              </span>
              <p className="text-sm text-ink/75">
                <span className="font-semibold text-ink">{boatDives.title}:</span> {boatDives.promise} Meet 7:45AM.
              </p>
            </div>

            <Link href="/training" className="link-arrow self-start text-deep" data-reveal>
              Training details <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div data-reveal className="relative min-h-[120px] flex-1 overflow-hidden rounded-(--radius) lg:col-span-6">
            <Image
              src={trainingGroup.image}
              alt={trainingGroup.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              placeholder="blur"
              className="scale-[1.1] object-cover object-[50%_35%]"
              data-parallax
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function BreatheShala() {
  return (
    <section id="breathe" aria-labelledby="breathe-title" className="fit bg-foam text-ink">
      <div className="container-x gap-tight">
        <div className="flex flex-col items-start gap-y-tight lg:flex-row lg:items-end lg:justify-between lg:gap-x-tight">
          <h2 id="breathe-title" data-reveal className="display h-lg">
            Breathe in the shala.
          </h2>
          <div data-reveal className="flex max-w-[44ch] flex-col items-start gap-1">
            <p className="text-ink/70">{yoga.promise}</p>
            <Link href="/training#yoga" className="link-arrow text-deep">
              Yoga for freedivers <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Below lg the reel and the four pillars share one swipe row, and the reel is exactly 9:16 of
            the row's height so its burned-in captions are never cropped. The row grows to fill the
            screen, so the scroller sits absolutely inside it: that gives it the definite height
            aspect-ratio needs. */}
        <div className="relative min-h-[360px] flex-1 lg:flex lg:min-h-0 lg:flex-col">
          <div className="swipe absolute inset-0 lg:static lg:m-0 lg:grid lg:flex-1 lg:grid-cols-12 lg:overflow-visible lg:p-0">
            <VideoReel
              src="/video/blue-earth.mp4"
              poster="/video/blue-earth-poster.webp"
              label="Life at Apneista and Blue Earth Village"
              className="aspect-[9/16] lg:col-span-4 lg:aspect-auto"
            />
            <div className="contents lg:col-span-8 lg:grid lg:grid-cols-2 lg:grid-rows-2 lg:gap-tight">
              {yoga.pillars.map((p) => (
                <Link
                  key={p.name}
                  href="/training#yoga"
                  data-reveal
                  className="group relative isolate flex w-[58%] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-(--radius) p-[clamp(12px,1.6vw,22px)] text-foam sm:w-[38%] lg:w-auto"
                >
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 60vw"
                    placeholder="blur"
                    className="-z-10 object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 -z-10 scrim-b" />
                  <h3 className="text-lg font-semibold lg:text-xl">{p.name}</h3>
                  <p className="mt-0.5 text-sm leading-snug text-white/80">{p.line}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
