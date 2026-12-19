export type Experience = {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
  skills: string[];
};

// Newest first. The first entry is highlighted without implying ongoing employment.
export const experience: Experience[] = [
  {
    role: "Associate Software Engineer",
    organization: "Wegren Technologies Private Limited",
    period: "Mar 2025 – Oct 2026",
    location: "Bengaluru · Remote",
    highlights: [
      "Built responsive interfaces for healthcare and education platforms with Angular and TypeScript.",
      "Connected healthcare workflows to REST APIs and built reusable components with Angular Material.",
      "Added lazy loading so feature modules load when users need them.",
    ],
    skills: ["Angular", "TypeScript", "Angular Material", "REST APIs"],
  },
  {
    role: "Software Developer",
    organization: "ATS",
    period: "Jan 2024 – Mar 2025",
    location: "Sirsi · On-site",
    highlights: [
      "Built a React invoice generator for a family-owned transportation business.",
      "Developed a billing tool to calculate trip charges and track vehicle expenses.",
      "Maintained both tools locally and adapted them to the team’s daily billing process.",
    ],
    skills: ["React", "JavaScript"],
  },
  {
    role: "React Developer",
    organization: "Sutradhar Project Consultancy Pvt. Ltd. · Internship",
    period: "Jul 2023 – Jan 2024",
    location: "Sirsi · On-site",
    highlights: [
      "Improved the multilingual homepage and built responsive React interfaces.",
      "Created reusable components, managed UI state and loaded data from REST APIs with Axios.",
    ],
    skills: ["React", "JavaScript", "Axios", "REST APIs"],
  },
  {
    role: "Open Source Developer",
    organization: "Requestly · Open-source contributions",
    period: "May 2023 – Jun 2023",
    location: "Sirsi · Remote",
    highlights: [
      "Corrected breadcrumb capitalization in the Modify API Response editor and renamed “Copy Text” to “Copy Link” to describe the action accurately.",
      "Adjusted the Created By column width and updated the import and export icons in the rules list.",
    ],
    skills: [],
  },
  {
    role: "Transition to front-end development",
    organization: "Career break",
    period: "Aug 2022 – Jun 2023",
    location: "Sirsi",
    highlights: [
      "Earned the Meta Front-End Developer certificate and built personal projects while learning HTML, CSS, JavaScript and React.",
    ],
    skills: [],
  },
  {
    role: "Customer Service Advisor",
    organization: "[24]7.ai",
    period: "Nov 2020 – Aug 2022",
    location: "Bengaluru · On-site",
    highlights: [
      "Supported customers by chat and email before a promotion to the rewards team, where I investigated account discrepancies and handled escalations.",
    ],
    skills: [],
  },
];
