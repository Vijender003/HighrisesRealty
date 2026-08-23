import type { Developer } from "./types";

export const developers: Developer[] = [
  {
    slug: "arche",
    name: "ARCHE ESTATES",
    est: "1992",
    delivered: 31,
    current: 4,
    rep: "Three decades of low-density, high-finish residential work on the Golf Course corridor. Known for holding delivery timelines and for buildings that age well.",
    images: [
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=1200&q=80&auto=format&fit=crop",
    ],
  },
  {
    slug: "aurelia",
    name: "AURELIA & CO",
    est: "1998",
    delivered: 23,
    current: 5,
    rep: "A design-led developer with a small, deliberate portfolio. Every launch is positioned at the top quartile of its micro-market and finishes accordingly.",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493397212122-2b85dda8106b?w=1200&q=80&auto=format&fit=crop",
    ],
  },
  {
    slug: "sansara",
    name: "SANSARA GROUP",
    est: "2004",
    delivered: 17,
    current: 6,
    rep: "The most active name on Golf Course Extension and Dwarka Expressway. Strong construction velocity; a track record of delivering within two quarters of RERA dates.",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1200&q=80&auto=format&fit=crop",
    ],
  },
  {
    slug: "meridian-urban",
    name: "MERIDIAN URBAN",
    est: "2012",
    delivered: 9,
    current: 5,
    rep: "A younger urbanist studio-developer. Mixed-use townships and commercial high streets on SPR; aggressive amenities per acre.",
    images: [
      "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80&auto=format&fit=crop",
    ],
  },
  {
    slug: "northfield",
    name: "NORTHFIELD GROUP",
    est: "2001",
    delivered: 19,
    current: 7,
    rep: "Volume developer across New Gurgaon and Sohna with disciplined pricing. The default choice in the ₹1–3 CR belt for first-time buyers.",
    images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=1200&q=80&auto=format&fit=crop",
    ],
  },
];

export const developerBySlug = (slug: string) => developers.find((d) => d.slug === slug);
