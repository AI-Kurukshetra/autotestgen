export const frameworks = [
  { value: "playwright", label: "Playwright" },
  { value: "selenium", label: "Selenium" },
  { value: "cypress", label: "Cypress" }
];

export const languages = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "csharp", label: "C#" }
];

export const landingFeatures = [
  {
    title: "DOM-aware scanning",
    description: "Fetch page HTML, inspect interactive elements, and summarize what matters before generation."
  },
  {
    title: "Framework-specific output",
    description: "Generate test suites for Playwright, Selenium, or Cypress in the language your team uses."
  },
  {
    title: "Editor-first results",
    description: "Review generated code in Monaco, copy it instantly, or download it as a ready-to-edit file."
  },
  {
    title: "Built for SaaS workflows",
    description: "Protected routes, Supabase auth, seeded data, and Vercel-ready deployment are built in."
  }
];

export const howItWorks = [
  "Paste a URL and choose the framework and language.",
  "AutoTestGen AI scans the DOM and detects buttons, forms, inputs, links, dropdowns, and navigation.",
  "The app generates a production-ready suite with positive, negative, and edge-case coverage.",
  "Users review the code in Monaco, then copy, download, or regenerate it."
];
