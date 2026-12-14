// Text for the Experience and Skills parts of the site. Edit it here.
import type { IconName } from "../components/Icon";

export interface TimelineItem {
  group: "work" | "education";
  title: string;
  /** Label and date under the dot on the timeline. */
  short: string;
  when: string;
  meta: string;
  icon: IconName;
  color: string;
  badge?: string;
  text?: string;
  tags: string[];
  /** Shown after "What I built" is tapped. */
  points?: string[];
}

/** Used by the Experience section and by the phone's Experience tab. */
export const timeline: TimelineItem[] = [
  { group: "work", title: "Java Full Stack Developer", short: "HCLTech", when: "2025 to now", meta: "HCLTech, Hyderabad · September 2025 to present", icon: "briefcase", color: "#3d7bff", badge: "Current",
    text: "I develop and enhance web application features with Java, Spring Boot, React, JavaScript and REST APIs.",
    tags: ["Java", "Spring Boot", "React", "REST APIs", "Agile"],
    points: [
      "Develop and integrate REST APIs between the front end and backend",
      "Build responsive React components with JavaScript, HTML, CSS and Bootstrap",
      "Resolve application and UI issues using logs, API responses and root-cause analysis",
      "Test and validate APIs, and confirm fixes before delivery",
      "Contributed to enhancements that improved performance by about 20%",
      "Work in Agile sprints with QA, backend developers and business stakeholders",
    ] },
  { group: "work", title: "Hospital Management System", short: "Hospital system", when: "Project", meta: "Java and MySQL project", icon: "pill", color: "#22b96f",
    text: "A system to manage patients, doctors and appointments, with appointment booking and tracking that reduces manual record keeping.",
    tags: ["Java", "MySQL"] },
  { group: "education", title: "B.Tech in Information Technology", short: "B.Tech in IT", when: "2025", meta: "Malla Reddy University, Telangana · April 2025", icon: "cap", color: "#0fb5a8",
    text: "Placed first in the Group Discussion and in the Brain Quiz held by the university's Technical Club.",
    tags: ["GPA 8.4"] },
];

export type SkillIcon = "play" | "shield" | "puzzle" | "gear" | "mobile" | "globe" | "code" | "database" | "wrench" | "award";

export interface SkillCard {
  title: string;
  text: string;
  icon: SkillIcon;
  color: string;
  items: string[];
  /** Shown after the arrow is tapped. */
  more?: string[];
  used: string;
  wide?: boolean;
}

/** Cards in the Skills section below the phone. */
export const skillCards: SkillCard[] = [
  { title: "Backend", icon: "puzzle", color: "#35d07f", text: "Server-side features and the APIs behind them.",
    items: ["Spring Boot", "Spring MVC", "REST APIs", "API Integration"], more: ["Backend Development"], used: "Used at HCLTech." },
  { title: "Frontend", icon: "globe", color: "#b668ff", text: "Responsive screens for web applications.",
    items: ["React", "HTML5", "CSS3", "Bootstrap"], used: "Used at HCLTech." },
  { title: "Programming", icon: "code", color: "#3ee27a", text: "Languages and object-oriented fundamentals.",
    items: ["Java 8/17", "JavaScript", "TypeScript", "SQL"], more: ["Object-Oriented Programming"], used: "Java is used at HCLTech and in the hospital project." },
  { title: "Databases", icon: "database", color: "#3d8bff", text: "Storing and querying application data.",
    items: ["PostgreSQL", "MySQL"], used: "MySQL is used in the Hospital Management System." },
  { title: "Cloud & DevOps", icon: "gear", color: "#ffaa1f", text: "Building, shipping and running applications.",
    items: ["AWS", "Docker", "Docker Compose", "CI/CD", "GitHub Actions"], used: "AWS and CI/CD are part of the work at HCLTech." },
  { title: "Quality & Practices", icon: "shield", color: "#14e3d4", text: "Keeping code reliable and teamwork smooth.",
    items: ["API Testing", "API Documentation", "Debugging", "Root-Cause Analysis"], more: ["Code Reviews", "Agile/Scrum"], used: "Part of the sprint work at HCLTech." },
  { title: "Tools", icon: "wrench", color: "#ffb32c", text: "Everyday development tools.",
    items: ["Git", "GitHub", "GitLab", "IntelliJ IDEA"], used: "Used at HCLTech." },
  { title: "Certifications", icon: "award", color: "#12d6e8", text: "Certificates in programming and English.",
    items: ["Programming in Java (NPTEL)", "Cambridge English B2"], used: "Java by NPTEL, English by Cambridge." },
];
