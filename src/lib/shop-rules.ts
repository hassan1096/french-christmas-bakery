export type ShopLanguage = "fr" | "en";

// One shared Christmas campaign for everyone, not a visitor-specific deadline.
// December 26 inclusive: December 27 00:00 Paris = December 26 23:00 UTC.
// The visible timer describes repeating 72-hour cycles, not the offer deadline.
export const PROMOTION_START = Date.parse("2026-12-03T12:22:52Z");
export const PROMOTION_END = Date.parse("2026-12-26T23:00:00Z");
export const CYCLE_MS = 72 * 60 * 60 * 1000;
export const PROMOTION_DISCOUNT = 0.4;

export function browserLanguage(language: string): ShopLanguage {
  return language.toLowerCase().trim().split(/[-_,;\s]/)[0] === "fr" ? "fr" : "en";
}

export function promotionActive(now: number): boolean {
  return now >= PROMOTION_START && now < PROMOTION_END;
}

export function packPrice(basePrice: number, count: number, now: number): number {
  return promotionActive(now) && (count === 40 || count === 60)
    ? Math.round(basePrice * (1 - PROMOTION_DISCOUNT) * 100) / 100
    : basePrice;
}

export function money(value: number, lang: ShopLanguage): string {
  return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    style: "currency", currency: "USD", currencyDisplay: "narrowSymbol",
  }).format(value);
}

/** End of the 72-hour cycle running at `now`, never later than the general end. */
export function cycleEnd(now: number): number {
  if (now < PROMOTION_START) return Math.min(PROMOTION_START + CYCLE_MS, PROMOTION_END);
  const n = Math.floor((now - PROMOTION_START) / CYCLE_MS) + 1;
  return Math.min(PROMOTION_START + n * CYCLE_MS, PROMOTION_END);
}

export function countdown(now: number): [string, string, string] {
  const seconds = Math.max(0, Math.floor((cycleEnd(now) - now) / 1000));
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((n) => String(n).padStart(2, "0")) as [string, string, string];
}