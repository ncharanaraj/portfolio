import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import App from "./App";

afterEach(cleanup);
test("section links point to existing headings", () => {
  render(<App />);
  for (const name of ["Projects", "Contact"]) {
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

test("primary navigation has a valid home target and a working resume request", () => {
  render(<App />);
  const home = screen.getByRole("link", { name: "Home" });
  expect(home.getAttribute("aria-current")).toBe("location");
  expect(home.getAttribute("href")).toBe("#" + screen.getByRole("main").id);
  expect(
    screen.getByRole("link", { name: /Request r/i }).getAttribute("href"),
  ).toBe("mailto:ncharanaraj@gmail.com?subject=Resume%20request");
  expect(
    screen
      .getByRole("button", { name: "Open navigation menu" })
      .getAttribute("aria-expanded"),
  ).toBe("false");
});
