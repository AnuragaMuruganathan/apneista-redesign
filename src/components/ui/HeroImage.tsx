import { getImageProps, type StaticImageData } from "next/image";

type Props = {
  src: StaticImageData;
  /** Portrait 9:16 slice of the same photo (scripts/optimize-images.mjs writes it as *-m.webp). */
  mobile: StaticImageData;
  alt: string;
  className?: string;
  objectPosition?: string;
};

/**
 * Full-screen hero photo. Images are served unoptimized (no srcset), so <picture> picks the file:
 * phones get the small portrait slice, everything else the landscape original.
 * The <picture> fills the section, so it doubles as the parallax trigger frame.
 */
export function HeroImage({ src, mobile, alt, className = "", objectPosition }: Props) {
  const common = { alt, fill: true, sizes: "100vw", placeholder: "blur" as const };
  const phone = getImageProps({ ...common, src: mobile }).props;
  const {
    props: { style, ...img },
  } = getImageProps({ ...common, src, loading: "eager", fetchPriority: "high" });

  return (
    <picture className="absolute inset-0 -z-10 overflow-hidden">
      <source media="(max-width: 767px)" srcSet={phone.srcSet ?? phone.src} />
      <img {...img} alt={alt} style={{ ...style, objectPosition }} className={className} data-parallax />
    </picture>
  );
}
