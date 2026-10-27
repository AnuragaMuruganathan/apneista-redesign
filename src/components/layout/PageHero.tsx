import type { StaticImageData } from "next/image";
import Link from "next/link";
import { HeroImage } from "@/components/ui/HeroImage";

type Props = {
  title: string;
  lede: string;
  image: StaticImageData;
  /** Portrait slice of `image` for phones. */
  mobileImage: StaticImageData;
  alt: string;
  links?: { label: string; href: string }[];
  imagePosition?: string;
};

/** Detail-route hero: exactly one screen below the header. */
export function PageHero({ title, lede, image, mobileImage, alt, links, imagePosition = "center" }: Props) {
  return (
    <section className="relative isolate flex min-h-(--screen) items-end overflow-hidden bg-trench">
      <HeroImage src={image} mobile={mobileImage} alt={alt} className="scale-[1.12] object-cover" objectPosition={imagePosition} />
      <div aria-hidden className="absolute inset-0 -z-10 scrim-b" />
      <div aria-hidden className="absolute inset-0 -z-10 scrim-l opacity-70" />

      <div className="container-x pb-(--pad)">
        <h1 data-intro className="display h-xl max-w-[16ch]">
          {title}
        </h1>
        <p data-intro className="lede mt-tight max-w-[46ch] text-white/80">
          {lede}
        </p>
        {links && (
          <ul data-intro className="mt-tight flex flex-wrap gap-tight">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-black/20 px-5 text-sm font-semibold backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-abyss"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
