import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { nav, site, whatsappLink } from "@/content/site";
import { BookButton } from "@/components/booking/BookButton";
import { SocialLinks, InstagramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { Logo } from "@/components/ui/Logo";
import ig02 from "@/assets/images/gallery/ig-02.webp";
import ig03 from "@/assets/images/gallery/ig-03.webp";
import ig05 from "@/assets/images/gallery/ig-05.webp";
import ig06 from "@/assets/images/gallery/ig-06.webp";
import ig07 from "@/assets/images/gallery/ig-07.webp";
import ig09 from "@/assets/images/gallery/ig-09.webp";
import ig10 from "@/assets/images/gallery/ig-10.webp";
import ig11 from "@/assets/images/gallery/ig-11.webp";

// Clean square frames only (no story captions or posters); the first four show on phones.
// Decorative: the link around the strip carries the label.
const gallery = [ig05, ig03, ig11, ig02, ig09, ig10, ig07, ig06];

/** Closing screen shared by every route: contact, Instagram strip, then the page footer. */
export function SiteEnd() {
  return (
    <div className="flex flex-col bg-abyss text-foam lg:min-h-(--screen)">
      <section id="contact" aria-label="Contact" className="flex flex-1 flex-col">
        <div className="container-x grid flex-1 content-center gap-tight py-(--pad) lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display h-lg max-w-[14ch]">Take the first breath.</h2>
            <p className="lede mt-tight max-w-[40ch] text-white/70">Tell us your dates. We’ll find the right course for you.</p>
            <div className="mt-tight flex flex-wrap gap-tight">
              <BookButton>Book now</BookButton>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <WhatsAppIcon className="size-5" />
                WhatsApp us
              </a>
            </div>
          </div>

          <address className="grid gap-tight not-italic sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:self-end">
            <a href={site.maps} target="_blank" rel="noopener noreferrer" className="group flex min-h-11 gap-tight">
              <MapPin className="mt-1 size-5 shrink-0 text-sky" aria-hidden />
              <span className="text-white/80 transition-colors group-hover:text-foam">
                {site.address.map((line, i) => (
                  <span key={line} className="lg:block">
                    {line}
                    {i < site.address.length - 1 && <span className="lg:hidden">, </span>}
                  </span>
                ))}
              </span>
            </a>
            <div className="grid">
              <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-tight text-white/80 hover:text-foam">
                <Mail className="size-5 shrink-0 text-sky" aria-hidden />
                {site.email}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-tight text-white/80 hover:text-foam">
                <Phone className="size-5 shrink-0 text-sky" aria-hidden />
                {site.phoneDisplay}
              </a>
              <p className="flex min-h-11 items-center gap-tight text-white/80">
                <Clock className="size-5 shrink-0 text-sky" aria-hidden />
                {site.hours}
              </p>
            </div>
          </address>
        </div>

        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group/strip relative grid grid-cols-4 lg:grid-cols-8"
          aria-label={`Follow ${site.instagramHandle} on Instagram`}
        >
          {gallery.map((src, i) => (
            <span key={src.src} className={`relative aspect-square overflow-hidden ${i >= 4 ? "max-lg:hidden" : ""}`}>
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 1024px) 12.5vw, 25vw"
                className="object-cover transition-transform duration-700 ease-(--ease-out-expo) group-hover/strip:scale-105"
              />
            </span>
          ))}
          <span className="pointer-events-none absolute inset-0 grid place-items-center bg-black/25 transition-colors duration-500 group-hover/strip:bg-black/45">
            <span className="inline-flex items-center gap-tight rounded-full bg-black/55 px-5 py-3 text-sm font-semibold backdrop-blur-md">
              <InstagramIcon className="size-5" />
              {site.instagramHandle}
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </span>
        </a>
      </section>

      <footer className="container-x grid gap-1 py-[clamp(10px,2vh,24px)] lg:flex lg:items-center lg:justify-between lg:gap-tight">
        <div className="flex items-center justify-between gap-tight lg:contents">
          <Link href="/" aria-label="Apneista home">
            <Logo />
          </Link>
          <SocialLinks className="lg:order-last" />
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-tight text-sm font-semibold text-white/70">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 items-center hover:text-foam">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="hidden text-xs text-white/60 xl:block">{site.fullName}</p>
      </footer>
    </div>
  );
}
