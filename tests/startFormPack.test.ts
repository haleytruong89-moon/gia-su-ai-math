// D39: "Hỏi cô" from a pack fills the question in (the child can still change it).
import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => {} }) }));
const { StartForm } = await import("@/app/start-form");

describe("D39: the start form with a pack question", () => {
  it("the question's text is in the box", () => {
    const pack = { slug: "uoc-va-boi", title: "Ôn ƯCLN", item: "cau-4", statement: "Tìm ƯCLN(96, 144)", ku: "T6.11", nhiemVu: null };
    expect(renderToStaticMarkup(createElement(StartForm, { pack }))).toContain(">Tìm ƯCLN(96, 144)</textarea>");
    expect(renderToStaticMarkup(createElement(StartForm, {}))).toContain("></textarea>");
  });
});
