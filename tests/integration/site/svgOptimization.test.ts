import { JSDOM } from "jsdom";
import { optimize } from "svgo";
import { describe, expect, it } from "vitest";

describe("SVG optimization dependency compatibility", () => {
  it("inlines matching selector styles while preserving their visual properties", () => {
    const result = optimize(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
        <style>
          .content[data-zone="primary"] > .accent:not([data-state="muted"]) {
            fill: #123456;
            stroke: #654321;
            stroke-width: 2;
          }
        </style>
        <g class="content" data-zone="primary">
          <path class="accent" data-state="active" d="M2 2h16v16H2z"/>
        </g>
      </svg>
    `);
    const dom = new JSDOM(result.data, { contentType: "image/svg+xml" });

    try {
      const document = dom.window.document;
      const path = document.querySelector("path");
      const actualStyle = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path"
      ).style;
      const expectedStyle = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path"
      ).style;

      expect(document.documentElement.getAttribute("viewBox")).toBe(
        "0 0 20 20"
      );
      expect(document.querySelector("style")).toBeNull();
      expect(path).not.toBeNull();

      for (const [property, value] of Object.entries({
        fill: "#123456",
        stroke: "#654321",
        "stroke-width": "2"
      })) {
        actualStyle.setProperty(
          property,
          path!.style.getPropertyValue(property) ||
            path!.getAttribute(property) ||
            ""
        );
        expectedStyle.setProperty(property, value);
        expect(actualStyle.getPropertyValue(property)).toBe(
          expectedStyle.getPropertyValue(property)
        );
      }
    } finally {
      dom.window.close();
    }
  });

  it("prefixes IDs without breaking gradient and clipping references", () => {
    const result = optimize(
      `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="accent">
              <stop stop-color="#123456"/>
              <stop offset="1" stop-color="#654321"/>
            </linearGradient>
            <clipPath id="viewport">
              <circle cx="10" cy="10" r="8"/>
            </clipPath>
          </defs>
          <path fill="url(#accent)" clip-path="url(#viewport)"
            d="M0 0h20v20H0z"/>
        </svg>
      `,
      {
        plugins: [
          "preset-default",
          { name: "prefixIds", params: { prefix: "portfolio-scene" } }
        ]
      }
    );
    const dom = new JSDOM(result.data, { contentType: "image/svg+xml" });

    try {
      const document = dom.window.document;
      const path = document.querySelector("path");
      expect(path).not.toBeNull();

      for (const [attribute, targetName] of [
        ["fill", "linearGradient"],
        ["clip-path", "clipPath"]
      ]) {
        const reference = path!
          .getAttribute(attribute)
          ?.match(/^url\(#([^)]+)\)$/);
        expect(reference).not.toBeNull();
        expect(reference?.[1]).toMatch(/^portfolio-scene/);
        expect(document.getElementById(reference![1])?.localName).toBe(
          targetName
        );
      }

      expect(
        document
          .querySelector("linearGradient stop")
          ?.getAttribute("stop-color")
      ).toBe("#123456");
      expect(document.querySelector("clipPath circle")?.getAttribute("r")).toBe(
        "8"
      );
    } finally {
      dom.window.close();
    }
  });
});
