import { describe, expect, it } from "vitest";
import { festiveOn, festiveScript, isNewYearSeason } from "@/lib/festive";

const d = (s: string) => new Date(`${s}T12:00:00`);

describe("New Year decorations", () => {
  it("are in season from 8 December to 14 January", () => {
    expect(isNewYearSeason(d("2026-12-07"))).toBe(false);
    expect(isNewYearSeason(d("2026-12-08"))).toBe(true);
    expect(isNewYearSeason(d("2026-12-31"))).toBe(true);
    expect(isNewYearSeason(d("2027-01-07"))).toBe(true);
    expect(isNewYearSeason(d("2027-01-14"))).toBe(true);
    expect(isNewYearSeason(d("2027-01-15"))).toBe(false);
    expect(isNewYearSeason(d("2027-07-01"))).toBe(false);
  });

  it("follow the visitor's choice", () => {
    expect(festiveOn(d("2026-12-20"), "off")).toBe(false);
    expect(festiveOn(d("2026-12-20"), null)).toBe(true);
    expect(festiveOn(d("2026-12-07"), null)).toBe(false);
    expect(festiveOn(d("2026-12-07"), "on")).toBe(true);
  });

  it("the inline script agrees with isNewYearSeason", () => {
    for (const [day, saved, want] of [
      ["2026-12-20", null, true],
      ["2026-12-20", "off", false],
      ["2026-12-07", null, false],
      ["2026-12-07", "on", true],
      ["2027-01-14", null, true],
      ["2027-01-15", null, false],
    ] as const) {
      const attrs: Record<string, string> = {};
      const store: Record<string, string> = saved ? { festive: saved } : {};
      const RealDate = Date;
      const fake = class extends RealDate {
        constructor(...a: []) {
          super(...(a.length ? a : [`${day}T12:00:00`]) as [string]);
        }
      };
      new Function("document", "localStorage", "location", "URLSearchParams", "Date", festiveScript)(
        { documentElement: { setAttribute: (k: string, v: string) => (attrs[k] = v) } },
        { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => (store[k] = v) },
        { search: "" },
        URLSearchParams,
        fake,
      );
      expect(attrs["data-festive"] === "ny", `${day} ${saved}`).toBe(want);
    }
  });

  it("a preview link saves the choice", () => {
    const store: Record<string, string> = {};
    const attrs: Record<string, string> = {};
    new Function("document", "localStorage", "location", "URLSearchParams", festiveScript)(
      { documentElement: { setAttribute: (k: string, v: string) => (attrs[k] = v) } },
      { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => (store[k] = v) },
      { search: "?festive=on" },
      URLSearchParams,
    );
    expect(store.festive).toBe("on");
    expect(attrs["data-festive"]).toBe("ny");
  });
});
