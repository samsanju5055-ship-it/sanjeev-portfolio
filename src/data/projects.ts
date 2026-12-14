import type { IconName } from "../components/Icon";
import type { TechName } from "../components/TechLogo";

export type ProjectId = "hospital" | "hcltech";
type Color = "blue" | "red" | "teal" | "violet" | "sky" | "orange";

/** Gradient start and end for each card colour. */
export const cardColors: Record<Color, [string, string]> = {
  blue: ["#0a84ff", "#0057d8"],
  red: ["#ff5a36", "#d70f52"],
  teal: ["#00c2a8", "#047d7a"],
  violet: ["#a53cf5", "#4a2fd6"],
  sky: ["#05a8f5", "#0058d0"],
  orange: ["#ffa51f", "#ff5f00"],
};

export interface FeatureCard {
  color: Color;
  icon: IconName;
  title: string;
  text: string;
  /** Shown when the card is tapped. */
  more: string;
}

export interface Project {
  id: ProjectId;
  name: string;
  /** Line under the name in the Projects list. */
  summary: string;
  /** Line on the Home slider. */
  tagline: string;
  letter: string;
  iconColor: string;
  slideColor: string;
  /** The second word of the screen heading, shown in the accent colour. */
  verb: string;
  /** Small label and sentence in the screen header. */
  label: string;
  intro: string;
  head: string;
  accent: string;
  art: "route" | "heartbeat";
  cards: FeatureCard[];
  banner: string;
  tech: TechName[];
}

export const projects: Project[] = [
  {
    id: "hospital",
    name: "Hospital Management",
    summary: "Java and MySQL project",
    tagline: "Java and MySQL",
    letter: "H",
    iconColor: "#10b981",
    slideColor: "#05473d",
    verb: "built",
    label: "Hospital Management System",
    intro: "Patients, doctors and appointments in one place",
    head: "#052f36",
    accent: "#22d39a",
    art: "heartbeat",
    cards: [
      { color: "teal", icon: "family", title: "Patients", text: "Manage patient information", more: "Organised records for each patient" },
      { color: "blue", icon: "person", title: "Doctors", text: "Manage doctor information", more: "Doctors kept alongside patients and appointments" },
      { color: "violet", icon: "bell", title: "Booking", text: "Book appointments", more: "An appointment booking workflow" },
      { color: "sky", icon: "route", title: "Tracking", text: "Follow each appointment", more: "An appointment tracking workflow" },
      { color: "orange", icon: "doc", title: "Records", text: "Less paperwork", more: "Reduces manual record management" },
      { color: "red", icon: "terminal", title: "Java + MySQL", text: "What it is built with", more: "Java for the application, MySQL for the data" },
    ],
    banner: "Built to organise hospital information and reduce manual record keeping.",
    tech: ["Java", "MySQL"],
  },
  {
    id: "hcltech",
    name: "Web apps at HCLTech",
    summary: "Java full stack · Since 2025",
    tagline: "Java, Spring Boot, React",
    letter: "W",
    iconColor: "#047857",
    slideColor: "#072a21",
    verb: "do",
    label: "HCLTech · Current role",
    intro: "Full stack work on web application features",
    head: "#072a21",
    accent: "#ffc94d",
    art: "route",
    cards: [
      { color: "teal", icon: "link", title: "REST APIs", text: "Connect front end and backend", more: "Develop and integrate APIs for feature delivery" },
      { color: "blue", icon: "grid", title: "React UI", text: "Responsive components", more: "Built with JavaScript, HTML, CSS and Bootstrap" },
      { color: "red", icon: "terminal", title: "Debugging", text: "Find the real cause", more: "Logs, API responses and root-cause analysis" },
      { color: "violet", icon: "doc", title: "Testing", text: "Check before delivery", more: "API validation and functional testing" },
      { color: "orange", icon: "gear", title: "Performance", text: "About 20% better", more: "Contributed to enhancements with that result" },
      { color: "sky", icon: "chat", title: "Teamwork", text: "Agile sprints", more: "Planning, code reviews and deployment activities" },
    ],
    banner: "Git, GitHub and GitLab, IntelliJ IDEA, AWS and CI/CD workflows.",
    tech: ["Java", "Spring Boot", "React", "REST APIs", "AWS"],
  },
];
