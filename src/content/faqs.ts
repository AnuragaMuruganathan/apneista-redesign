export type Faq = { q: string; a: string };

export const faqGroups: { title: string; items: Faq[] }[] = [
  {
    title: "Getting started",
    items: [
      { q: "What is Apneista?", a: "A beachfront freediving and yoga school in Amed: courses, daily training, yoga, events and trips." },
      { q: "What makes you different?", a: "A friendly, non-competitive approach that treats freediving as a mind-body practice, blending yoga with modern science." },
      { q: "Do I need experience?", a: "No. You only need to be comfortable in water and able to swim at a basic level." },
      { q: "Can I come solo?", a: "Absolutely. Most students do, and the community makes it easy to settle in." },
      { q: "How do I book?", a: "Send us a WhatsApp or use the booking form. Book ahead in peak season. A non-refundable deposit secures your spot." },
    ],
  },
  {
    title: "Courses & training",
    items: [
      { q: "Which courses do you offer?", a: "Level 1 (2 days), Level 2 (3 days), Level 3 (4–5 days), Masters (2 or 4 weeks) and Instructor (10 days)." },
      { q: "What’s included?", a: "Equipment, theory, pool and ocean sessions, safety skills, video and an Apneista certificate. Molchanovs fees and café food are extra." },
      { q: "What if I don’t meet certification requirements?", a: "Totally normal. You get a certificate of completion, your progress is saved, and you can continue any time." },
      { q: "Can I keep training after my course?", a: "Yes. Level 2 divers join the daily 8AM group after a safety assessment. Below Level 2, book personal coaching." },
      { q: "What does coaching look like?", a: "9AM–12PM: stretching, one ocean session, personal coaching and video analysis." },
      { q: "Do you dive deeper than 50 m?", a: "Yes. Boat dives run three times a week for divers going past 50 m." },
    ],
  },
  {
    title: "Practical",
    items: [
      { q: "Where are you?", a: "Jemeluk Bay, Amed, on Bali’s north-east coast. Classrooms and café on the beach, with the pool and shala at Blue Earth Village." },
      { q: "Why Amed?", a: "Shore diving to depth, warm clear water, a real freediving community and a calm, affordable pace of life." },
      { q: "Is it safe?", a: "Yes. Standard protocols, rescue training, and always a buddy or a professional." },
      { q: "Do I need my own gear?", a: "Courses include mask, fins, wetsuit and weights. Training includes weights; other gear can be rented." },
      { q: "Is there yoga?", a: "Daily, in the shala run with our sister company Blue Earth Village, alongside the 25 m pool." },
      { q: "How soon will you reply?", a: "Within one business day on WhatsApp, email or Instagram." },
    ],
  },
];

export const transfers = [
  { from: "Denpasar Airport", time: "2.5–3.5 h", price: "IDR 600–900K" },
  { from: "Ubud", time: "2.5–3 h", price: "IDR 500–800K" },
  { from: "Canggu · Seminyak · Kuta", time: "3.5–4 h", price: "IDR 700K–1M" },
];
