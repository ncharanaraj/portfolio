import {
  faAngular,
  faCss3Alt,
  faHtml5,
  faReact,
  faSquareJs,
} from "@fortawesome/free-brands-svg-icons";

export const primarySkills = [
  { name: "React", icon: faReact },
  { name: "Angular", icon: faAngular },
  { name: "TypeScript", icon: null },
  { name: "JavaScript", icon: faSquareJs },
  { name: "HTML5", icon: faHtml5 },
  { name: "CSS3", icon: faCss3Alt },
];

export const skillGroups = [
  {
    name: "Supporting technologies",
    items: [
      "Redux Toolkit",
      "RxJS",
      "Angular Material",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "Socket.IO",
      "Chart.js",
    ],
  },
  {
    name: "Tools and practices",
    items: [
      "Git",
      "GitHub",
      "Vite",
      "Vitest",
      "React Testing Library",
      "Responsive design",
      "Keyboard accessibility",
      "Lazy loading",
    ],
  },
];
