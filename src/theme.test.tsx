import {
  fireEvent,
  render,
  screen,
  cleanup,
  act,
} from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import App from "./App";

function mockSystem(dark: boolean) {
  const media = Object.assign(new EventTarget(), { matches: dark });
  vi.stubGlobal("matchMedia", () => media);
  return (matches: boolean) =>
    act(() => {
      media.matches = matches;
      media.dispatchEvent(new Event("change"));
    });
}

const toggle = () =>
  screen.getByRole("button", { name: /^(Dark|Light) mode$/ });
function expectMode(dark: boolean) {
  expect(document.documentElement.classList.contains("dark")).toBe(dark);
  expect(toggle().getAttribute("aria-label")).toBe(
    dark ? "Light mode" : "Dark mode",
  );
  expect(document.documentElement.style.colorScheme).toBe(
    dark ? "dark" : "light",
  );
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
  document.documentElement.classList.remove("dark");
});

test("tracks system changes until a manual choice, then restores system mode", () => {
  const setSystem = mockSystem(true);
  render(<App />);
  expectMode(true);
  setSystem(false);
  expectMode(false);
  fireEvent.click(toggle());
  expectMode(true);
  expect(localStorage.getItem("portfolio-theme")).toBe("dark");
  setSystem(true);
  setSystem(false);
  expectMode(true);
  fireEvent.click(screen.getByRole("button", { name: "Use system theme" }));
  expectMode(false);
  expect(localStorage.getItem("portfolio-theme")).toBeNull();
});

test("saved light theme overrides dark system after remount and syncs across tabs", () => {
  mockSystem(true);
  const first = render(<App />);
  fireEvent.click(toggle());
  first.unmount();
  render(<App />);
  expectMode(false);
  localStorage.setItem("portfolio-theme", "dark");
  fireEvent(
    window,
    new StorageEvent("storage", { key: "portfolio-theme", newValue: "dark" }),
  );
  expectMode(true);
});

test("still switches when browser storage is blocked", () => {
  mockSystem(false);
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  render(<App />);
  fireEvent.click(toggle());
  expectMode(true);
});
