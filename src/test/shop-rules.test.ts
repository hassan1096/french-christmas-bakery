import { describe, expect, it } from "vitest";
import { PACKS } from "@/config/site";
import { PROMOTION_START, PROMOTION_END, CYCLE_MS, browserLanguage, countdown, packPrice, promotionActive } from "@/lib/shop-rules";

describe("Shop rules", () => {
  it("discounts the 40 pack by 40 percent", () => expect(packPrice(19.85, 40, PROMOTION_START)).toBe(11.91));
  it("discounts the 60 pack by 40 percent", () => expect(packPrice(22.99, 60, PROMOTION_START)).toBe(13.79));
  it("does not discount the 20 pack", () => expect(packPrice(11, 20, PROMOTION_START)).toBe(11));
  it("sells the 20 pack at 11 dollars", () => expect(PACKS[0]?.basePrice).toBe(11));
  it("uses a 72 hour timer cycle", () => expect(CYCLE_MS).toBe(72 * 60 * 60 * 1000));
  it("restarts the timer at 72 hours when a cycle ends", () => {
    expect(countdown(PROMOTION_START + CYCLE_MS)).toEqual(["72", "00", "00"]);
    expect(promotionActive(PROMOTION_START + CYCLE_MS)).toBe(true);
    expect(countdown(PROMOTION_START + CYCLE_MS + 3600000)).toEqual(["71", "00", "00"]);
  });
  it("cuts the last cycle at the general end", () => expect(countdown(Date.parse("2026-12-26T19:00:00Z"))).toEqual(["04", "00", "00"]));
  it("starts the Christmas campaign on December 3", () => expect(PROMOTION_START).toBe(Date.parse("2026-12-03T12:22:52Z")));
  it("ends after December 26 inclusive at midnight Paris time", () => expect(PROMOTION_END).toBe(Date.parse("2026-12-26T23:00:00Z")));
  it("keeps the offer active throughout December 26", () => expect(promotionActive(Date.parse("2026-12-26T22:59:59Z"))).toBe(true));
  it("preserves the three pack sizes", () => expect(PACKS.map(p => p.count)).toEqual([20, 40, 60]));
  it("does not discount before the campaign begins", () => expect(packPrice(19.85, 40, PROMOTION_START - 1)).toBe(19.85));
  it("ends without restarting or negative time", () => {
    expect(promotionActive(PROMOTION_END)).toBe(false);
    expect(countdown(PROMOTION_END + 10000)).toEqual(["00", "00", "00"]);
    expect(packPrice(22.99, 60, PROMOTION_END)).toBe(22.99);
  });
  it("uses French for French browsers", () => { expect(browserLanguage("fr-FR")).toBe("fr"); expect(browserLanguage("fr-CA")).toBe("fr"); });
  it("uses English for other browsers", () => { expect(browserLanguage("en-GB")).toBe("en"); expect(browserLanguage("de-DE")).toBe("en"); expect(browserLanguage("es-ES,es;q=0.9")).toBe("en"); expect(browserLanguage("it")).toBe("en"); });
  it("reads French from a browser language header", () => expect(browserLanguage("fr,en;q=0.8")).toBe("fr"));
  it("gives the 60 pack the lowest unit price", () => {
    const prices = PACKS.map(p => packPrice(p.basePrice, p.count, PROMOTION_START) / p.count);
    expect(prices[2]).toBeLessThan(prices[0] ?? 0);
    expect(prices[2]).toBeLessThan(prices[1] ?? 0);
  });
  it("keeps distinct French and English checkout links for every pack", () => {
    expect(PACKS.map(p => p.link.fr)).toEqual([
      "https://shop.beacons.ai/delices.maison/999d248fb6f4-4f92-8c7c-c0b95e38968a",
      "https://shop.beacons.ai/delices.maison/b56fe518-96c8-4c7d-9046-5d3b32f62824",
      "https://shop.beacons.ai/delices.maison/4cec94e4-278e-45c9-ae48-1b2f18d49d15",
    ]);
    expect(PACKS.map(p => p.link.en)).toEqual([
      "https://shop.beacons.ai/delices.maison/9d89f4fd-fbec-4b3e-b461-eed147d0e30a",
      "https://shop.beacons.ai/delices.maison/93588ae7-2264-4e8c-a143-35f39b2c8eef",
      "https://shop.beacons.ai/delices.maison/02b4f25d-28fe-447f-b04a-e0950c441025",
    ]);
  });
});