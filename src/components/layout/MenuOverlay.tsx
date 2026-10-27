"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { nav, site } from "@/content/site";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { BookButton } from "@/components/booking/BookButton";
import { lockScroll, unlockScroll } from "@/lib/scroll";

type Props = { open: boolean; onNavigate: () => void };

/** Mobile menu. Sits *under* the fixed header, so the bar never moves or gets covered. */
export function MenuOverlay({ open, onNavigate }: Props) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const menu = panel.current;
    if (!open || !menu) return;
    const content = document.getElementById("content");
    content?.setAttribute("inert", "");
    lockScroll();
    menu.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onNavigate();
    const onResize = () => window.innerWidth >= 1024 && onNavigate();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      content?.removeAttribute("inert");
      unlockScroll();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      // Hand focus back to the toggle so keyboard users don't drop to <body>.
      const focused = document.activeElement;
      if (!focused || focused === document.body || menu.contains(focused)) {
        document.querySelector<HTMLElement>('[aria-controls="mobile-menu"]')?.focus({ preventScroll: true });
      }
    };
  }, [open, onNavigate]);

  return (
    <div
      id="mobile-menu"
      ref={panel}
      data-open={open}
      inert={!open}
      className="menu-panel fixed inset-0 flex flex-col overflow-y-auto bg-trench pt-(--nav-h) text-foam lg:hidden"
      style={{ zIndex: "var(--z-menu)" }}
      data-lenis-prevent
    >
      <nav aria-label="Mobile" className="container-x flex-1 py-6">
        <ul className="divide-y divide-white/10">
          {nav.map((item, i) => (
            <li key={item.href} className="menu-row py-3" style={{ "--row": i } as React.CSSProperties}>
              <Link href={item.href} onClick={onNavigate} className="block py-1 text-[2rem] leading-tight font-light">
                {item.label}
              </Link>
              {item.children && (
                <ul className="mt-tight flex flex-wrap gap-tight">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        onClick={onNavigate}
                        className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm font-semibold text-white/80"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div
        className="menu-row container-x grid gap-tight border-t border-white/10 py-6"
        style={{ "--row": nav.length } as React.CSSProperties}
      >
        <BookButton className="btn btn-light w-full" onClick={onNavigate}>
          Book now
        </BookButton>
        <div className="flex items-center justify-between gap-tight">
          <a href={`mailto:${site.email}`} className="text-sm text-white/70">
            {site.email}
          </a>
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}
