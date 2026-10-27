"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { ChevronDown } from "lucide-react";
import { nav } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { BookButton } from "@/components/booking/BookButton";
import { MenuOverlay } from "./MenuOverlay";
import { DepthGauge } from "./DepthGauge";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Opaque on purpose: page content starts below it, so nothing ever shows through or under it. */}
      <header className="fixed inset-x-0 top-0 h-(--nav-h) bg-trench text-foam" style={{ zIndex: "var(--z-header)" }}>
        <div className="container-x flex h-full items-center justify-between gap-tight">
          <Link href="/" aria-label="Apneista home" onClick={closeMenu} className="rounded-lg">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="relative flex h-11 items-center gap-1 rounded-full px-4 text-[0.95rem] font-semibold text-white/85 transition-colors hover:text-foam aria-[current=page]:text-foam"
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        className="size-3.5 opacity-60 transition-transform duration-300 group-focus-within:rotate-180 group-hover:rotate-180"
                        aria-hidden
                      />
                    )}
                    <span
                      aria-hidden
                      className={`absolute inset-x-4 bottom-1.5 h-px origin-left bg-sky transition-transform duration-300 group-hover:scale-x-100 ${isActive(item.href) ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </Link>

                  {item.children && (
                    <div className="invisible absolute top-full left-1/2 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="w-72 rounded-2xl border border-white/10 bg-trench p-2 shadow-2xl shadow-black/40">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="flex min-h-11 items-center justify-between gap-tight rounded-xl px-4 py-2.5 text-sm font-semibold text-white/85 transition-colors hover:bg-white/8 hover:text-foam"
                            >
                              {child.label}
                              {child.note && <span className="text-xs font-normal text-sky">{child.note}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-tight">
            <DepthGauge />
            <BookButton className="btn btn-light min-h-11 px-5 text-sm max-sm:hidden">Book now</BookButton>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 lg:hidden"
            >
              <span
                aria-hidden
                className={`absolute h-px w-5 bg-current transition-transform duration-300 ${menuOpen ? "rotate-45" : "-translate-y-[4px]"}`}
              />
              <span
                aria-hidden
                className={`absolute h-px w-5 bg-current transition-transform duration-300 ${menuOpen ? "-rotate-45" : "translate-y-[4px]"}`}
              />
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onNavigate={closeMenu} />
    </>
  );
}
