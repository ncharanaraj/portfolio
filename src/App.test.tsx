import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import App from "./App";

afterEach(cleanup);
test("section links point to existing sections", () => {
  render(<App />);
  for (const name of ["About", "Experience", "Projects", "Skills", "Contact"]) {
    const link = screen.getByRole("link", { name }) as HTMLAnchorElement;
    expect(
      document
        .querySelector(link.hash)
        ?.matches("h2, section[aria-labelledby]"),
    ).toBe(true);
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

test("primary navigation has a valid home target and a direct resume download", () => {
  render(<App />);
  const home = screen.getByRole("link", { name: "Home" });
  expect(home.getAttribute("aria-current")).toBe("location");
  expect(home.getAttribute("href")).toBe("#" + screen.getByRole("main").id);
  const links = screen.getAllByRole("link", {
    name: /Download r/i,
    hidden: true,
  });
  expect(links).toHaveLength(4);
  for (const link of links) {
    expect(link.getAttribute("href")).toBe(
      "/Charanaraj_N_Frontend_Developer.pdf",
    );
    expect(link.hasAttribute("download")).toBe(true);
  }
  expect(
    screen
      .getByRole("button", { name: "Open navigation menu" })
      .getAttribute("aria-expanded"),
  ).toBe("false");
});

test("hero introduces the developer and links to the project showcase", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
    "Charanaraj N",
  );
  expect(
    screen.getByRole("link", { name: "Explore My Work" }).getAttribute("href"),
  ).toBe("#projects-section");
  expect(screen.getByRole("region", { name: "Behind the Code." }).id).toBe(
    "about",
  );
});

test("experience keeps the latest role visible and lets visitors expand older work", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: "Associate Software Engineer" }),
  ).toBeTruthy();
  const button = screen.getByRole("button", { name: "Open Source Developer" });
  const panel = document.getElementById(button.getAttribute("aria-controls")!)!;
  expect(panel.hidden).toBe(true);
  fireEvent.click(button);
  expect(panel.hidden).toBe(false);
  expect(panel.textContent).toContain("Copy Link");
  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("false");
});

test.each(["/missing", "/projects/missing/"])(
  "offers recovery from %s",
  (path) => {
    window.history.replaceState({}, "", path);
    try {
      render(<App />);
      expect(
        screen.getByRole("heading", { name: "Page not found." }),
      ).toBeTruthy();
      expect(
        screen
          .getByRole("link", { name: /Explore Projects/ })
          .getAttribute("href"),
      ).toBe("/#projects-section");
    } finally {
      window.history.replaceState({}, "", "/");
    }
  },
);

test("navigation updates the page description and indexing policy", () => {
  window.history.replaceState({}, "", "/missing");
  try {
    render(<App />);
    const robots = () =>
      document.querySelector('meta[name="robots"]')?.getAttribute("content");
    expect(robots()).toBe("noindex");
    fireEvent.click(screen.getByRole("link", { name: "CN. Home" }));
    expect(robots()).toBe("index, follow");
    expect(
      document
        .querySelector('meta[name="description"]')
        ?.getAttribute("content"),
    ).toContain("Angular");
  } finally {
    window.history.replaceState({}, "", "/");
  }
});
