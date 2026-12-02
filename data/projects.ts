export type Project = {
  title: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  featured: boolean;
  liveUrl?: string;
  sourceUrl?: string;
};

export const projects: Project[] = [
  {
    title: "SafeWalk",
    category: "Mobile application · Capstone",
    year: "2026",
    description:
      "A personal safety and emergency check-in concept designed to help users share journey progress, monitor check-in timers, and alert trusted contacts when support may be needed.",
    stack: ["Flutter", "Firebase", "Google Maps"],
    featured: true
  },
  {
    title: "TaskPay Edu",
    category: "Education technology · Concept",
    year: "2026",
    description:
      "A student-support platform concept connecting school-approved tasks with a points-based reward system to help students access practical academic assistance.",
    stack: ["FlutterFlow", "Database Design", "UI/UX"],
    featured: true
  },
  {
    title: "Coffee Cashiering Management System",
    category: "Web application · Academic project",
    year: "2025",
    description:
      "A cashiering and operations system concept covering product and category management, order entry, sales monitoring, user roles, and daily reporting.",
    stack: ["PHP", "MySQL", "HTML", "CSS"],
    featured: false
  }
];
