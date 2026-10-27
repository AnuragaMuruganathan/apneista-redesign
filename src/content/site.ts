export const site = {
  name: "Apneista",
  fullName: "Apneista Freediving & Yoga School",
  url: "https://apneista.com",
  tagline: "Explore your mind-body connection",
  intro: "Friendly, non-competitive freediving and yoga on the beach in Amed, Bali.",
  phoneDisplay: "+62 821-4649-8087",
  whatsapp: "6282146498087",
  email: "info@apneista.com",
  address: ["Jl. I Ketut Natih, Purwakerti", "Amed Jemeluk, Karangasem", "Bali 80852, Indonesia"],
  hours: "Open daily · 8AM – 6PM",
  maps: "https://www.google.com/maps/search/?api=1&query=Apneista+Freediving+Amed+Bali",
  instagram: "https://www.instagram.com/apneistafreediving/",
  instagramHandle: "@apneistafreediving",
  facebook: "https://www.facebook.com/apneista",
  blueEarth: "https://www.blueearthvillage.com/training",
  aboveBelow: "https://www.abovebelow.life",
} as const;

export const stats = [
  { value: 15, suffix: "", label: "Years teaching" },
  { value: 6000, suffix: "+", label: "Happy students" },
  { value: 80, suffix: "m", label: "Depth available" },
  { value: 7, suffix: "", label: "Days a week" },
] as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; note?: string }[];
};

export const nav: NavItem[] = [
  {
    label: "Courses",
    href: "/courses",
    children: [
      { label: "Level 1 · Basics", href: "/courses#level-1", note: "2 days" },
      { label: "Level 2 · Advanced", href: "/courses#level-2", note: "3 days" },
      { label: "Level 3 · Deep", href: "/courses#level-3", note: "4–5 days" },
      { label: "Masters", href: "/courses#masters", note: "4 weeks" },
      { label: "Instructor", href: "/courses#instructor", note: "10 days" },
    ],
  },
  {
    label: "Training",
    href: "/training",
    children: [
      { label: "Training group", href: "/training#training-group", note: "Daily 8AM" },
      { label: "Boat dives", href: "/training#boat-dives", note: "50 m +" },
      { label: "Yoga for freedivers", href: "/training#yoga", note: "Daily" },
    ],
  },
  {
    label: "Trips",
    href: "/trips",
    children: [
      { label: "Manta rays", href: "/trips#mantas", note: "Nusa Penida" },
      { label: "Liberty wreck", href: "/trips#liberty-wreck", note: "Tulamben" },
      { label: "Liveaboard", href: "/trips#liveaboard", note: "Raja Ampat" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "FAQs", href: "/faqs" },
];

/** Builds a WhatsApp deep link with a prefilled message. */
export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
