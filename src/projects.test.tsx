import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import ProjectDetails from "./components/ProjectDetails";
import { projects, projectPath } from "./data/projects";
import { MemoryRouter, Routes, Route } from "react-router";
import ProjectsSection, { useProjectView } from "./components/ProjectsSection";

function Gallery() {
  const view = useProjectView();
  return (
    <MemoryRouter>
      <ProjectsSection {...view} />
    </MemoryRouter>
  );
}
afterEach(cleanup);
test("show more expands only matching projects and resets for a new filter", () => {
  render(<Gallery />);
  expect(screen.getAllByRole("article")).toHaveLength(3);
  fireEvent.click(screen.getByRole("button", { name: "React" }));
  fireEvent.click(screen.getByRole("button", { name: "Show more projects" }));
  expect(screen.getAllByRole("article")).toHaveLength(4);
  expect(screen.queryByText("Employee Directory")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Angular" }));
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByText("Employee Directory")).toBeTruthy();
  expect(screen.queryByText("Live demo", { exact: false })).toBeNull();
});
test("each card has a unique case study and a project-specific source", () => {
  render(<Gallery />);
  fireEvent.click(screen.getByRole("button", { name: "Show more projects" }));
  const paths = screen
    .getAllByRole("link", { name: /View case study/ })
    .map((link) => link.getAttribute("href"));
  expect(new Set(paths).size).toBe(5);
  for (const link of screen.getAllByRole("link", { name: /GitHub/ })) {
    expect(link.getAttribute("href")).toMatch(
      /^https:\/\/github.com\/ncharanaraj\/.+/,
    );
  }
});

test.each(projects)("renders the $title case study from its URL", (project) => {
  render(
    <MemoryRouter initialEntries={[projectPath(project)]}>
      <Routes>
        <Route
          path="/projects/:slug"
          element={<ProjectDetails mode="light" toggle={() => {}} />}
        />
      </Routes>
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    project.title,
  );
  expect(screen.getByText(project.decision)).toBeTruthy();
  expect(
    screen.getByRole("link", { name: /Back to projects/ }).getAttribute("href"),
  ).toBe("/#projects-section");
});
