import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import SkillsSection from "./components/SkillsSection";
import CredentialsSection from "./components/CredentialsSection";

afterEach(cleanup);
test("core skills remain visible while supporting tools can be toggled", () => {
  render(<SkillsSection />);
  for (const name of [
    "React",
    "Angular",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
  ]) {
    expect(screen.getByText(name).closest("details")).toBeNull();
  }
  const summary = screen.getByText(/Supporting technologies/i);
  const details = summary.closest("details")!;
  const initial = details.open;
  fireEvent.click(summary);
  expect(details.open).toBe(!initial);
  expect(details.contains(screen.getByText("Redux Toolkit"))).toBe(true);
  fireEvent.click(summary);
  expect(details.open).toBe(initial);
});
test("education and certificate link show the verified qualifications", () => {
  render(<CredentialsSection />);
  expect(
    screen.getByText("Visvesvaraya Technological University"),
  ).toBeTruthy();
  expect(screen.getByText("Computer Science")).toBeTruthy();
  expect(
    screen
      .getByRole("link", { name: /Meta Front-End Developer/ })
      .getAttribute("href"),
  ).toBe(
    "https://www.coursera.org/account/accomplishments/professional-cert/5QFN8K4D7ULP",
  );
});
