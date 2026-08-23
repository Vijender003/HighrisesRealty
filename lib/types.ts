export type ScorePart = { k: string; v: number };

export type Market = {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  x: number;
  y: number;
  labelSide: "l" | "r" | "t" | "b";
  stats: {
    projects: number;
    bandLow: number;
    bandHigh: number;
    psf: number;
    growth: number;
    yield: number;
  };
  infra: string[];
  lifestyle: string[];
  connectivity: { place: string; time: string }[];
  bestFor: string[];
};

export type Config = {
  label: string;
  area: string;
  priceCr: number;
  view: string;
  availability: string;
  seed: number;
};

export type Project = {
  slug: string;
  name: string;
  developer: string;
  market: string;
  sector: string;
  type: "RESIDENTIAL" | "COMMERCIAL";
  status: "UNDER CONSTRUCTION" | "READY TO MOVE" | "NEW LAUNCH";
  possession: string;
  rera: string | null;
  verified: string;
  startingCr: number;
  psf: number;
  units: string;
  siteArea: string;
  density: string;
  headline: string[];
  description: string[];
  configs: Config[];
  paymentPlan: string;
  charges: string;
  history: { label: string; psf: number }[] | null;
  score: { total: number; parts: ScorePart[] };
  read: { like: string[]; know: string[]; bestFor: string[] };
  amenities: { name: string; note: string }[];
  travel: { place: string; time: string }[];
  images: string[];
};

export type Developer = {
  slug: string;
  name: string;
  est: string;
  delivered: number;
  current: number;
  rep: string;
  images: string[];
};

export type Article = {
  slug: string;
  category: string;
  title: string;
  dek: string;
  date: string;
  read: string;
  image: string;
  body: string[];
  quote?: string;
};
