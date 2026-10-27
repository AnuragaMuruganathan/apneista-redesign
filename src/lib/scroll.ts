"use client";

import type Lenis from "lenis";
import { navHeight, ScrollTrigger } from "./gsap";

// A single Lenis instance lives for the whole app; components reach it through these helpers
// so they still work when smooth scrolling is off (reduced motion).
let lenis: Lenis | null = null;
let locks = 0;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

export function lockScroll() {
  locks++;
  if (locks > 1) return;
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  document.documentElement.style.overflow = "";
  lenis?.start();
}

export function scrollToY(y: number, immediate = false) {
  if (lenis) lenis.scrollTo(y, { immediate, duration: 1.1 });
  else window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
}

/** Scrolls an element to just below the fixed header. */
export function scrollToElement(el: Element, immediate = false) {
  const y = el.getBoundingClientRect().top + window.scrollY - navHeight();
  scrollToY(y, immediate);
}

/** Re-measures pins and Lenis after the page height changes. */
export function remeasure() {
  ScrollTrigger.refresh();
  lenis?.resize();
}

// Pinned sections can hydrate after the first hash jump and push the target down by thousands
// of pixels. For a short window after navigation, every pin set-up re-lands the hash target.
let hashWindowUntil = 0;

export function armHashSettle(ms = 3000) {
  hashWindowUntil = performance.now() + ms;
}

export function cancelHashSettle() {
  hashWindowUntil = 0;
}

export function settleHash() {
  remeasure();
  if (!location.hash || performance.now() > hashWindowUntil) return;
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) scrollToElement(target, true);
}
