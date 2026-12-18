export const filters = [
  "All",
  "React",
  "Angular",
  "MERN",
  "JavaScript",
] as const;
export type Filter = (typeof filters)[number];

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  filters: Exclude<Filter, "All">[];
  repo: string;
  server?: string;
  demo?: string;
  problem: string;
  implementation: string;
  decision: string;
  walkthrough: string;
}

export const projects: Project[] = [
  {
    slug: "careflow",
    title: "CareFlow",
    category: "Healthcare operations",
    summary:
      "A hospital dashboard for scheduling appointments, reviewing prescriptions and finding lab reports by patient.",
    tags: ["React", "TypeScript", "Redux Toolkit", "Zod"],
    filters: ["React"],
    repo: "careFlow",
    demo: "https://care-flow-zeta.vercel.app/",
    problem:
      "A single patient can have several appointments, prescriptions and test results. Staff need to find the right records without losing track of which patient they are reviewing.",
    implementation:
      "I built connected views for appointments, patient records and lab reports. I used Redux Toolkit for shared state and React Hook Form with Zod to validate entries.",
    decision:
      "The interface shows different actions for different roles. The demo uses JSON Server and checks roles in the browser. A production healthcare system would also need server-side authorization.",
    walkthrough:
      "Use fictional data only. Filter the appointment list by patient, then open a lab report. The demo service may take a moment to start.",
  },
  {
    slug: "employee-directory",
    title: "Employee Directory",
    category: "People management",
    summary:
      "An Angular practice app for browsing employee profiles and maintaining department and designation selections.",
    tags: ["Angular", "TypeScript", "Reactive Forms", "Signals"],
    filters: ["Angular"],
    repo: "learnAngular",
    problem:
      "Adding an employee and editing a profile require the same fields and validation. Separate screens could easily drift apart.",
    implementation:
      "I used one reactive form for both routes. Signals track form state, a shared service supplies department data and a separate service handles HTTP requests.",
    decision:
      "The router loads the employee feature and its individual views on demand. The directory can open a profile directly without loading every editor first.",
    walkthrough:
      "Follow the repository setup guide. Compare the add and edit routes, then try an invalid entry. Use an isolated API for write tests because the default configuration points to a shared demo service.",
  },
  {
    slug: "devtinder",
    title: "DevTinder",
    category: "Developer networking",
    summary:
      "A MERN application where developers discover profiles, manage connection requests and chat in real time.",
    tags: ["React", "Redux Toolkit", "Express", "MongoDB", "Socket.IO"],
    filters: ["React", "MERN", "JavaScript"],
    repo: "devTinder-web",
    server: "devTinder-Backend",
    demo: "https://devtinder.website/",
    problem:
      "Browsing a feed, responding to a request and starting a conversation involve the same people but different interaction states.",
    implementation:
      "I built the React client with Redux Toolkit and a Node.js API with Express and MongoDB. The API manages sessions, profiles, requests and connections.",
    decision:
      "The client uses HTTP for profile and connection data and Socket.IO for live chat. This lets an open conversation receive messages without repeatedly refreshing the feed.",
    walkthrough:
      "Sign in to browse the discovery feed, review connection requests and open a conversation. The client and API are available in separate repositories.",
  },
  {
    slug: "bloomplan",
    title: "BloomPlan AI",
    category: "Event planning",
    summary:
      "An editable event plan with a budget, timeline, guest list and invitation, starting from a one-sentence brief.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Gemini"],
    filters: ["React"],
    repo: "BloomPlan-AI",
    demo: "https://bloomplanai.vercel.app/",
    problem:
      "An event brief leaves planners with several separate tasks, from dividing the budget to tracking invitations. A generated answer alone is difficult to revise as the details change.",
    implementation:
      "I organized the plan into editable React views for the budget, timeline, checklist and guests. Planners can adjust the proposal and export it as a PDF.",
    decision:
      "Plan generation can use Gemini when configured. A deterministic sample generator keeps the editing workflow available without a key, so a demo plan may be simulated.",
    walkthrough:
      "Plan a meetup for 30 people in Bengaluru. Change the budget, review the timeline and export the revised plan.",
  },
  {
    slug: "interactive-dashboard",
    title: "Interactive Dashboard",
    category: "Data visualization",
    summary:
      "An analytics interface that pairs a bar chart with a detailed time series and shared audience filters.",
    tags: ["React", "JavaScript", "Chart.js"],
    filters: ["React", "JavaScript"],
    repo: "Interactive-dashboard",
    demo: "https://interactivedashboard.vercel.app/",
    problem:
      "A bar chart helps compare categories, but it cannot explain how one category changed over time.",
    implementation:
      "I connected a bar chart and a line chart through a shared selection. Selecting a bar updates the category shown in the detailed view.",
    decision:
      "A custom React hook owns the age, gender and date filters. Both charts use the same filtered data, so comparing categories does not require re-entering the filters.",
    walkthrough:
      "Choose a date range and an audience segment, then select a bar to inspect the corresponding trend.",
  },
];

export const projectPath = (project: Project) =>
  "/projects/" + project.slug + "/";
