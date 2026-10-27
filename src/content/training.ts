import type { StaticImageData } from "next/image";
import groupImg from "@/assets/images/training/group.webp";
import boatImg from "@/assets/images/training/boat.webp";
import sheenaImg from "@/assets/images/training/sheena.webp";
import shalaImg from "@/assets/images/training/shala.webp";
import asanaImg from "@/assets/images/training/yoga-asana.webp";
import pranayamaImg from "@/assets/images/training/yoga-pranayama.webp";
import bandhasImg from "@/assets/images/training/yoga-bandhas.webp";
import meditationImg from "@/assets/images/training/yoga-meditation.webp";

export const trainingGroup = {
  title: "Training group",
  promise: "Early mornings in Jemeluk Bay. Buoys and lines set, small groups, good vibes.",
  when: "Daily · 8AM",
  eligibility: "Level 2 + safety assessment",
  eligibilityNote: "Level 3 / AIDA 4: no assessment",
  assessment: "IDR 1.0M shared · 1.1M 1-on-1",
  packages: [
    { name: "Single", gear: "IDR 300K", own: "IDR 150K" },
    { name: "5 sessions", gear: "IDR 1.3M", own: "IDR 600K" },
    { name: "10 sessions", gear: "IDR 2.1M", own: "IDR 1.0M" },
  ],
  packagesNote: "Packages valid for one year. Weights always included.",
  image: groupImg,
  alt: "Three smiling freedivers at the surface with Mount Agung behind",
};

export const boatDives = {
  title: "Boat dives",
  promise: "Depth-focused sessions for divers chasing 50 m and beyond.",
  facts: [
    { k: "Meet", v: "7:45AM" },
    { k: "Departs", v: "8:00AM" },
    { k: "Group", v: "Min. 4 divers" },
    { k: "Who", v: "Training group" },
  ],
  policy: "Cancellations after 5PM the day before are charged.",
  quote: "The groups are kept small and the vibes are good!",
  quoteBy: "Sheena McNally",
  quoteRole: "Canadian national record holder",
  image: boatImg,
  quoteImage: sheenaImg,
  alt: "Traditional jukung boat on the black-sand beach at Amed",
};

export type YogaPillar = { name: string; line: string; image: StaticImageData; alt: string };

export const yoga = {
  title: "Yoga for freedivers",
  promise: "Daily classes in one of the most beautiful shalas in the world.",
  image: shalaImg,
  alt: "Open bamboo yoga shala overlooking Mount Agung",
  pillars: [
    { name: "Asana", line: "Strength and flexibility that cut CO₂ on long holds.", image: asanaImg, alt: "Students in downward dog in the shala" },
    { name: "Pranayama", line: "Breath control: the fourth limb of yoga.", image: pranayamaImg, alt: "Breathwork class with eyes closed" },
    { name: "Bandhas", line: "Core and thoracic control for depth.", image: bandhasImg, alt: "Seated practice facing the jungle" },
    { name: "Meditation", line: "Relaxation, focus and faster learning.", image: meditationImg, alt: "A student meditating facing Mount Agung" },
  ] satisfies YogaPillar[],
};
