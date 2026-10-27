import type { StaticImageData } from "next/image";
import level1 from "@/assets/images/courses/classroom.webp";
import level2 from "@/assets/images/home/pillar-courses.webp";
import level3 from "@/assets/images/misc/book.webp";
import masters from "@/assets/images/courses/masters.webp";
import instructor from "@/assets/images/misc/blog-safety.webp";

export type Course = {
  id: string;
  name: string;
  title: string;
  duration: string;
  price: string;
  promise: string;
  forWho: string;
  includes: string[];
  schedule?: { day: string; items: string[] }[];
  image: StaticImageData;
  alt: string;
};

export const courses: Course[] = [
  {
    id: "level-1",
    name: "Level 1",
    title: "Basics",
    duration: "2 days",
    price: "IDR 4.6M",
    promise: "Bali’s most complete beginner course. Calm, safe and personal.",
    forWho: "Everyone, from first-timers to strong swimmers",
    includes: [
      "Breathwork, equalisation & dive reflex",
      "4 ocean sessions + rescue skills",
      "GoPro footage & Level 1 manual",
      "Certificate + a free yoga class",
    ],
    schedule: [
      { day: "Day 1", items: ["Theory: breath & nervous system", "Equalisation lab", "2 ocean sessions"] },
      { day: "Day 2", items: ["Stretch & visualisation", "2 ocean sessions", "Safety, rescues & exam"] },
    ],
    image: level1,
    alt: "Two freedivers descending a line in clear blue water",
  },
  {
    id: "level-2",
    name: "Level 2",
    title: "Advanced",
    duration: "3 days",
    price: "IDR 6.5M",
    promise: "Go beyond 20 m with technique, autonomy and deep safety.",
    forWho: "Level 1 graduates or equivalent",
    includes: [
      "Static & dynamic pool training",
      "Free fall, turns & deep rescue",
      "Guided USAT Liberty wreck dive",
      "GoPro footage, manual & certificate",
    ],
    schedule: [
      { day: "Day 1", items: ["Static & dive reflex", "Technique assessment", "Pressure physics"] },
      { day: "Day 2", items: ["Dynamic in the 25 m pool", "Free fall & turnaround", "Deep rescue"] },
      { day: "Day 3", items: ["Depth exploration", "Safety-diving assessment", "Liberty wreck dive"] },
    ],
    image: level2,
    alt: "Two freedivers gliding down through sun rays",
  },
  {
    id: "level-3",
    name: "Level 3",
    title: "Deep",
    duration: "4–5 days",
    price: "On request",
    promise: "Dive below residual volume with mouthfill and a stronger dive response.",
    forWho: "Divers comfortable at residual volume",
    includes: [
      "Mouthfill & FRC diving",
      "Thoracic flexibility & BTV",
      "Double-line deep rescue",
      "Visualisation & modern hypnotherapy",
    ],
    image: level3,
    alt: "A lone freediver deep on the line in dark blue water",
  },
  {
    id: "masters",
    name: "Masters",
    title: "Full immersion",
    duration: "4 weeks",
    price: "USD 900",
    promise: "Near-unlimited diving in calm 45 m water, 100 m from shore.",
    forWho: "Level 2 + supervised training, or equivalent",
    includes: [
      "Level 3 curriculum + Wave 3 certification",
      "Daily yoga, breathwork & meditation",
      "Pool, gym, shala & café",
      "Half Masters available: 2 weeks",
    ],
    image: masters,
    alt: "Freediver resting at the surface of deep blue water",
  },
  {
    id: "instructor",
    name: "Instructor",
    title: "Teach",
    duration: "10 days",
    price: "USD 1,350",
    promise: "Turn your practice into a profession with Molchanovs certification.",
    forWho: "Level 3 or equivalent",
    includes: [
      "Molchanovs teaching system",
      "Teaching, presenting & rescue",
      "Legal, business & travel modules",
      "Manuals + instructor kit",
    ],
    image: instructor,
    alt: "Instructor and students at the surface seen from below",
  },
];
