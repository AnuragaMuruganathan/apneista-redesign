import Image from "next/image";
import mark from "@/assets/images/brand/mark-white.webp";

/** The original Apneista mark with the wordmark set live in Comfortaa (dotless ı, as in the logo). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-tight ${className}`}>
      <Image src={mark} alt="" className="h-9 w-auto lg:h-10" sizes="48px" />
      <span className="text-[1.45rem] leading-none font-normal tracking-[0.04em] lg:text-[1.6rem]" aria-hidden>
        apneısta
      </span>
      <span className="sr-only">Apneista</span>
    </span>
  );
}
