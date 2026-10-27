import type { StaticImageData } from "next/image";
import yogaImg from "@/assets/images/home/pillar-events.webp";
import danceImg from "@/assets/images/events/sunset-dance.webp";
import breathSpaceImg from "@/assets/images/events/breath-class.webp";
import beyondImg from "@/assets/images/home/event-beyond.webp";
import deepWeekImg from "@/assets/images/events/deep-week.webp";

export type RecurringEvent = {
  id: string;
  name: string;
  when: string;
  where: string;
  line: string;
  price?: string;
  image: StaticImageData;
  alt: string;
};

export const recurringEvents: RecurringEvent[] = [
  {
    id: "daily-yoga",
    name: "Daily yoga",
    when: "Every day",
    where: "Blue Earth Village",
    line: "Classes built to support your freediving.",
    image: yogaImg,
    alt: "Yoga class in the open bamboo shala",
  },
  {
    id: "sunset-dance",
    name: "Sunset dance",
    when: "Saturdays · 5:30PM",
    where: "Blue Earth Village",
    line: "Ecstatic dance as the sun drops behind Agung.",
    image: danceImg,
    alt: "Dancers on the shala deck at sunset",
  },
  {
    id: "breath-space",
    name: "Breath Space",
    when: "Fridays · 10–11AM",
    where: "Blue Earth Village",
    line: "Guided breathwork and meditation. All welcome.",
    price: "IDR 150K",
    image: breathSpaceImg,
    alt: "Teacher guiding a seated breathwork class in the shala",
  },
  {
    id: "beyond-breathwork",
    name: "Beyond Breathwork",
    when: "2-day intensive",
    where: "Amed",
    line: "Somatic, cognitive and cold-immersion breath tools.",
    price: "IDR 1.7M",
    image: beyondImg,
    alt: "Breathwork workshop in the shala",
  },
];

export const deepWeek = {
  name: "Deep Week",
  line: "Our annual week of deep diving, talks and community in Amed.",
  status: "Next dates announced on Instagram",
  image: deepWeekImg,
  alt: "A crowd of freedivers training together underwater",
};

/** Add dated events here (ISO dates). Past events hide themselves automatically. */
export type DatedEvent = { id: string; name: string; start: string; end?: string; where: string; line: string };
export const datedEvents: DatedEvent[] = [];
