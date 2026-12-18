import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import App from "./App";

afterEach(cleanup);
test("section links point to existing headings", () => {
  render(<App />);
  for (const name of ["Projects", "Contact Me"]) {
    const link = screen.getByRole("link", { name }) as HTMLAnchorElement;
    expect(document.querySelector(link.hash)?.tagName).toMatch(/^H[1-6]$/);
  }
});
test("visitors can email the developer directly", () => {
  render(<App />);
  expect(
    screen
      .getByRole("link", { name: "ncharanaraj@gmail.com" })
      .getAttribute("href"),
  ).toBe("mailto:ncharanaraj@gmail.com");
});
