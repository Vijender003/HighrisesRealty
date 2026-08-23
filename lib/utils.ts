export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

const crFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
});

export function cr(value: number, suffix = "") {
  return `₹${crFormatter.format(value)} CR${suffix}`;
}

export function inr(value: number) {
  return `₹${new Intl.NumberFormat("en-IN").format(Math.round(value))}`;
}

export function psf(value: number) {
  return `${inr(value)}/SQ.FT.`;
}

export function num(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

export function lockScroll(lock: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.style.overflow = lock ? "hidden" : "";
}

export function cx(...parts: Array<string | false | null | undefined>) {
  return cn(...parts);
}
