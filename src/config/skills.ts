/**
 * Mirrors the skills section of `cvData.ts` so the site and the CV stay in sync
 * without publishing a downloadable document.
 */
export const skillGroups = [
  {
    key: "languages",
    items: ["JavaScript", "TypeScript", "PHP", "HTML / CSS", "Sass"],
  },
  {
    key: "frontend",
    items: [
      "React",
      "Next.js",
      "Redux Toolkit",
      "Material-UI",
      "Tailwind CSS",
      "Inertia.js",
      "Vite",
    ],
  },
  {
    key: "backend",
    items: ["Node.js", "Express", "Laravel", "REST APIs", "Microservices"],
  },
  { key: "data", items: ["MongoDB", "Mongoose", "MySQL", "PostgreSQL"] },
  {
    key: "testing",
    items: ["Jest", "Playwright", "Cypress", "WCAG 2.1 AA", "Core Web Vitals"],
  },
  {
    key: "tooling",
    items: ["Git", "GitLab CI/CD", "Jira / Scrum", "Technical SEO"],
  },
  {
    key: "ai",
    items: ["Claude Code", "LLM prompting", "GitHub Copilot", "AI agents"],
  },
] as const;

export type SkillGroupKey = (typeof skillGroups)[number]["key"];
