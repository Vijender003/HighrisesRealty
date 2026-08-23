const U = (id: string, w = 2200) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const marketExtras: Record<
  string,
  { hero: string; demand: string; whyChoose: string[]; know: string[] }
> = {
  "golf-course-road": {
    hero: U("photo-1512453979798-5ea266f8880c"),
    demand: "VERY HIGH · SUPPLY-STARVED",
    whyChoose: [
      "The only corridor with rapid metro, golf club and fine dining inside ten minutes of each other",
      "Resale liquidity that behaves like South Mumbai — thin, fast, permanently expensive",
      "Completed social infrastructure: nothing left to wait for",
    ],
    know: [
      "Entry pricing is the city's highest; value scores will never lead here",
      "Road-facing towers carry genuine acoustic exposure despite berms",
      "New supply is nearly zero — most transactions are resale",
    ],
  },
  "golf-course-extension": {
    hero: U("photo-1545324418-cc1a3fa10c00"),
    demand: "HIGH · DEEPEST LAUNCH PIPELINE",
    whyChoose: [
      "Branded residences at roughly two-thirds of Golf Course Road pricing",
      "The strongest school and clubhouse pipeline in south Gurgaon",
      "3-year growth (+64%) leads all established corridors",
    ],
    know: [
      "Construction activity is constant — expect cranes as neighbours until ~2029",
      "Quality splits sharply between tiers of developers",
      "Last-mile retail still maturing sector by sector",
    ],
  },
  "dwarka-expressway": {
    hero: U("photo-1479839672679-a46483c0e7c8"),
    demand: "VERY HIGH · INVESTOR-LED",
    whyChoose: [
      "Operational elevated expressway retired the corridor's biggest risk",
      "Twenty minutes to IGI — the airport commute no other sector matches",
      "Largest inventory of new-generation launches with dual-aspect planning",
    ],
    know: [
      "Social infrastructure trails housing by two to three years",
      "61 active projects mean eventual resale competition is internal",
      "The easy appreciation has been banked; selection now matters more than direction",
    ],
  },
  spr: {
    hero: U("photo-1449824913935-59a10b8d2000"),
    demand: "BUILDING · END-USER LED",
    whyChoose: [
      "GCX-adjacent urbanism at a 25–30% discount",
      "Township formats with real sport and retail infrastructure",
      "Widened SPR has already compressed travel times year on year",
    ],
    know: [
      "Developer track records here are younger — verify delivery history",
      "Value depends on high streets actually opening",
      "Airport commute remains a genuine forty minutes",
    ],
  },
  "sohna-road": {
    hero: U("photo-1444723121867-7a241cacace9"),
    demand: "STEADY · RENTAL-DRIVEN",
    whyChoose: [
      "The city's best yield-to-entry-price ratio at 3.6% gross",
      "Healthcare and education anchors already operating",
      "Ready, occupied stock you can inspect before committing",
    ],
    know: [
      "Appreciation structurally trails premium corridors",
      "Tenant profile caps at mid-management salaries",
      "Cyber City commute is a real consideration for end users",
    ],
  },
  "new-gurgaon": {
    hero: U("photo-1480714378408-67cf0d13bc1b"),
    demand: "HIGH · VOLUME MARKET",
    whyChoose: [
      "The credible entry point to Gurgaon ownership below ₹2 CR",
      "Township master plans with schools inside the gates",
      "Logistics and institutional employment taking shape nearby",
    ],
    know: [
      "Long horizons only — five-year money behaves best here",
      "Metro proposals remain proposals; underwrite without them",
      "Density is visible; this is apartment living at scale",
    ],
  },
  "central-gurgaon": {
    hero: U("photo-1431576901776-e539bd916ba2"),
    demand: "CONSISTENT · LOW SUPPLY",
    whyChoose: [
      "Walkability the golf corridors cannot offer at any price",
      "Old-Gurgaon tree canopy with new-Gurgaon build quality",
      "Permanently liquid resale market",
    ],
    know: [
      "No skyline views — low-rise fabric is the character",
      "Amenity ceilings are deliberate in most boutique projects",
      "Inventory surfaces irregularly; engage early",
    ],
  },
  "mg-road": {
    hero: U("photo-1486406146926-c627a92ad1ab"),
    demand: "STABLE · CONVENIENCE-LED",
    whyChoose: [
      "Yellow Line metro at the doorstep",
      "Malls, hospitals and clubs within walking distance",
      "Gurgaon's original premium address, fully built out",
    ],
    know: [
      "Very thin supply — patience or premium required",
      "Traffic peaks test the location's patience",
      "Most product is older; verify specifications building by building",
    ],
  },
};

export const developerExtras: Record<
  string,
  { strengths: string[]; position: string; timeline: { year: string; event: string }[] }
> = {
  arche: {
    strengths: ["Delivery discipline", "Low-density planning", "Materials that age well"],
    position: "The legacy specialist. Arche trades volume for permanence and prices accordingly.",
    timeline: [
      { year: "1992", event: "Founded; first builder floors in Sushant Lok" },
      { year: "2004", event: "First gated estate on Golf Course Road" },
      { year: "2016", event: "Central Gurgaon low-density portfolio complete" },
      { year: "2023", event: "Halcyon House delivered ahead of schedule" },
    ],
  },
  aurelia: {
    strengths: ["Design-led launches", "Turnkey interiors", "Scarcity discipline"],
    position: "Small, deliberate, top-quartile. Aurelia launches rarely and finishes exceptionally.",
    timeline: [
      { year: "1998", event: "Founded by a design collective" },
      { year: "2009", event: "First branded residence on GCR" },
      { year: "2020", event: "Interiors programme brought fully in-house" },
      { year: "2024", event: "Noir 65 caps density at 17 units/acre" },
    ],
  },
  sansara: {
    strengths: ["Construction velocity", "Mid-market precision", "Corridor depth"],
    position: "The machine. Sansara's scale across GCX and Dwarka sets the pace competitors chase.",
    timeline: [
      { year: "2004", event: "Founded; first township in New Gurgaon" },
      { year: "2015", event: "Entered Golf Course Extension" },
      { year: "2021", event: "RERA delivery streak begins" },
      { year: "2026", event: "Six active projects across two corridors" },
    ],
  },
  "meridian-urban": {
    strengths: ["Township formats", "Amenity density", "High-street operations"],
    position: "Young urbanist studio-developer building mixed-use life, not just towers.",
    timeline: [
      { year: "2012", event: "Founded by ex-hospitality developers" },
      { year: "2018", event: "First live-work-play township on SPR" },
      { year: "2023", event: "Atlas Square commercial platform announced" },
      { year: "2026", event: "Five residential projects under construction" },
    ],
  },
  northfield: {
    strengths: ["Cost discipline", "Volume execution", "First-time buyer focus"],
    position: "The default choice in the ₹1–3 CR belt. Northfield wins on trust per rupee.",
    timeline: [
      { year: "2001", event: "Founded; affordable housing along NH-48" },
      { year: "2010", event: "First 10,000 homes delivered" },
      { year: "2019", event: "Sohna Road ready-stock strategy pays off" },
      { year: "2026", event: "Solis 95 becomes its largest launch ever" },
    ],
  },
};
