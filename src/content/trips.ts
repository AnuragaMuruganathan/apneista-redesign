import type { StaticImageData } from "next/image";
import mantasHero from "@/assets/images/trips/hero.webp";
import mantaPair from "@/assets/images/trips/mantas.webp";
import libertyHero from "@/assets/images/trips/liberty-b.webp";
import libertyMap from "@/assets/images/trips/liberty-map.webp";
import liveaboardHero from "@/assets/images/trips/liveaboard.webp";
import rajaAmpat from "@/assets/images/trips/raja-ampat.webp";
import sailboat from "@/assets/images/trips/sailboat.webp";
import baja from "@/assets/images/trips/baja.webp";

export type Trip = {
  id: string;
  name: string;
  place: string;
  promise: string;
  facts: string[];
  image: StaticImageData;
  alt: string;
};

export const trips: Trip[] = [
  {
    id: "mantas",
    name: "Freedive with mantas",
    place: "Nusa Penida · Day trip",
    promise: "Freedivers and snorkellers only. No scuba crowds.",
    facts: ["Speedboat from Padangbai", "Lunch, snacks & all gear", "No certification needed"],
    image: mantasHero,
    alt: "Freediver gliding beneath a squadron of manta rays",
  },
  {
    id: "liberty-wreck",
    name: "USAT Liberty wreck",
    place: "Tulamben · 20 min away",
    promise: "110 m of swim-throughs between 5 and 30 m.",
    facts: ["Stern, midship & bow zones", "Go early, before the scuba groups", "Mapped with our community"],
    image: libertyHero,
    alt: "Freediver exploring the coral-covered bow of the Liberty wreck",
  },
  {
    id: "liveaboard",
    name: "Raja Ampat liveaboard",
    place: "With Above Below",
    promise: "Caves, coral gardens, drop-offs and manta points.",
    facts: ["Wayag, Central & Misool", "Private boat accommodation", "Guided by freedivers"],
    image: liveaboardHero,
    alt: "Freediver swimming over a sunlit reef in Raja Ampat",
  },
];

export const mantaDetail = {
  includes: ["Lunch, snacks, tea & coffee", "All freediving equipment", "Manta briefing & interaction protocol"],
  needs: "Basic snorkelling and respect for marine life",
  credit: "Photos @thefrothlab",
  image: mantaPair,
  alt: "Two manta rays circling over the reef",
};

export const libertyDetail = {
  map: libertyMap,
  mapAlt: "Illustrated map of the USAT Liberty wreck in Tulamben Bay",
  zones: [
    { id: "stern", name: "Stern", depth: "5–20 m", line: "Cannon, rudder swim-through and the big hole at 11 m." },
    { id: "midship", name: "Midship", depth: "6–25 m", line: "Boilers, holds and crew quarters. Turtles and grouper." },
    { id: "bow", name: "Bow", depth: "12–30 m", line: "Arch, anchor and a second cannon at 28 m. Most advanced." },
  ],
};

export const liveaboardDetail = {
  options: [
    {
      name: "Raja Ampat",
      line: "Swim-throughs, caves, jetties and manta points across Wayag, Central and Misool.",
      image: rajaAmpat,
      alt: "Aerial view of Raja Ampat’s limestone islands",
    },
    {
      name: "Baja, Mexico",
      line: "Six days in the Sea of Cortez during the mobula ray migration.",
      image: baja,
      alt: "Mobula rays schooling in the Sea of Cortez",
    },
  ],
  boat: sailboat,
  boatAlt: "Traditional two-masted phinisi liveaboard at anchor",
  boatName: "Life aboard",
  boatLine: "A traditional phinisi is home for the week.",
};
