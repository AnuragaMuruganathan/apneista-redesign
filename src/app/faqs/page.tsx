import type { Metadata } from "next";
import Image from "next/image";
import { faqGroups, transfers } from "@/content/faqs";
import { PageMotion } from "@/components/layout/PageMotion";
import { PageHero } from "@/components/layout/PageHero";
import { BookButton } from "@/components/booking/BookButton";
import { FaqTabs } from "@/components/faqs/FaqTabs";
import heroImg from "@/assets/images/trips/reef.webp";
import heroMobile from "@/assets/images/trips/reef-m.webp";
import teamImg from "@/assets/images/place/amed-a.webp";
import cafeImg from "@/assets/images/place/amed-b.webp";

export const metadata: Metadata = {
  title: "FAQs · Freediving in Amed, Bali",
  description: "Experience, equipment, safety, booking and how to get to Amed: everything you need to know before freediving with Apneista.",
};

export default function FaqsPage() {
  return (
    <PageMotion>
      <PageHero
        title="Good questions"
        lede="Everything you need to know before your first breath-hold in Amed."
        image={heroImg}
        mobileImage={heroMobile}
        alt="Freediver silhouetted against the light inside a reef cave"
        imagePosition="50% 12%"
      />

      {/* Side by side in one screen on desktop; a screen each on phones. The photos absorb the
          leftover height, and shrink when an answer opens. */}
      <div
        data-screen-group
        className="container-x bg-foam text-ink [box-shadow:0_0_0_100vmax_var(--color-foam)] [clip-path:inset(0_-100vmax)] lg:grid lg:min-h-(--screen) lg:grid-cols-12 lg:gap-tight"
      >
        {/* On phones the next block's top padding already separates the two: no double band. */}
        <section aria-label="Frequently asked questions" className="fit gap-tight max-lg:pb-0 lg:col-span-8 lg:min-h-0">
          <div data-reveal>
            <FaqTabs groups={faqGroups} />
          </div>
          <div data-reveal className="relative min-h-[90px] flex-1 overflow-hidden rounded-(--radius)">
            <Image src={teamImg} alt="The Apneista team laughing together" fill sizes="(min-width: 1024px) 60vw, 100vw" placeholder="blur" className="object-cover object-[50%_30%]" />
          </div>
        </section>

        <section aria-labelledby="getting-here" className="fit gap-tight lg:col-span-4 lg:min-h-0">
          <div data-reveal className="grid gap-tight rounded-(--radius) bg-mist p-6">
            <h2 id="getting-here" className="text-xl font-semibold">
              Getting to Amed
            </h2>
            <table className="w-full text-sm">
              <caption className="sr-only">Private driver times and prices to Amed</caption>
              <thead>
                <tr className="text-left text-xs tracking-wider text-ink/65 uppercase">
                  <th scope="col" className="pb-2 font-semibold">From</th>
                  <th scope="col" className="pb-2 font-semibold">Drive</th>
                  <th scope="col" className="pb-2 text-right font-semibold">Driver</th>
                </tr>
              </thead>
              <tbody>
                {transfers.map((t) => (
                  <tr key={t.from} className="border-t border-ink/10">
                    <th scope="row" className="py-2.5 pr-2 text-left font-semibold">{t.from}</th>
                    <td className="py-2.5 pr-2 whitespace-nowrap">{t.time}</td>
                    <td className="py-2.5 text-right whitespace-nowrap">{t.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm text-ink/65">Scooters work for experienced riders. We’re happy to arrange a driver.</p>
            <BookButton interest="question" className="btn btn-dark">
              Ask us anything
            </BookButton>
          </div>
          <div data-reveal className="relative min-h-[90px] flex-1 overflow-hidden rounded-(--radius)">
            <Image src={cafeImg} alt="Students at the beachside café" fill sizes="(min-width: 1024px) 30vw, 100vw" placeholder="blur" className="object-cover" />
          </div>
        </section>
      </div>
    </PageMotion>
  );
}
