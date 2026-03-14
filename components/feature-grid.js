const features = [
  {
    icon: "DS",
    title: "Automated DOM analysis",
    body: "Scans page structure and highlights meaningful interactive elements without manual selector hunting."
  },
  {
    icon: "MF",
    title: "Multi-framework generation",
    body: "Switch between Selenium, Playwright, and Cypress based on the stack your team already runs."
  },
  {
    icon: "LO",
    title: "Multiple language outputs",
    body: "Generate suites in JavaScript, Python, Java, or C# for broader team compatibility."
  },
  {
    icon: "CA",
    title: "Coverage-aware cases",
    body: "Build scenarios for forms, buttons, navigation, modals, validations, and common regression paths."
  },
  {
    icon: "NT",
    title: "Negative testing support",
    body: "Include failure-path and validation-focused cases so generated suites are not limited to happy paths."
  },
  {
    icon: "CI",
    title: "Export and CI/CD fit",
    body: "Download generated scripts and use them in pull request checks or scheduled regression pipelines."
  }
];

export function FeatureGrid() {
  return (
    <div className="feature-grid">
      {features.map((feature) => (
        <article className="glass-card feature-card" key={feature.title}>
          <span className="feature-icon" aria-hidden="true">
            {feature.icon}
          </span>
          <h3>{feature.title}</h3>
          <p>{feature.body}</p>
        </article>
      ))}
    </div>
  );
}
