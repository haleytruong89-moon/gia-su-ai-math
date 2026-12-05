import { describe, expect, it } from "vitest";
import { packBackUrl, parsePackLink } from "@/lib/rules/packLink";

describe("D39: 'Hỏi cô' link from a Xưởng pack", () => {
  it("reads every piece of a good link", () => {
    expect(parsePackLink({ goi: "uoc-va-boi", ten: "Ôn ƯCLN", cau: "cau-4", de: "Tìm ƯCLN(96, 144)", ku: "t6.11", nhiem_vu: "run_7f3a" }))
      .toEqual({ slug: "uoc-va-boi", title: "Ôn ƯCLN", item: "cau-4", statement: "Tìm ƯCLN(96, 144)", ku: "T6.11", nhiemVu: "run_7f3a" });
  });
  it("only the pack is required; a piece that does not fit is dropped, not an error", () => {
    expect(parsePackLink({ goi: "uoc-va-boi", cau: "câu 4!", ku: "X1.1", nhiem_vu: "a b" }))
      .toEqual({ slug: "uoc-va-boi", title: null, item: null, statement: null, ku: null, nhiemVu: null });
  });
  it("no pack or a bad pack name → not a pack link", () => {
    expect(parsePackLink({})).toBeNull();
    expect(parsePackLink({ goi: "../etc" })).toBeNull();
    expect(parsePackLink({ goi: "-bad" })).toBeNull();
  });
  it("long or odd text is cut and cleaned", () => {
    const r = parsePackLink({ goi: "a", ten: "x".repeat(300), de: "đề\u0000 " + "y".repeat(3000) })!;
    expect([r.title!.length, r.statement!.length, r.statement!.includes("\u0000")]).toEqual([120, 2000, false]);
  });
  it("first value wins when a key repeats; ↩ goes to the pack page on the Launcher", () => {
    expect(parsePackLink({ goi: ["a1", "b2"] })?.slug).toBe("a1");
    expect(packBackUrl("uoc-va-boi")).toBe("/on-tap/uoc-va-boi");
  });
});
