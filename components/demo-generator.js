"use client";

import { useState } from "react";

const frameworkLabels = {
  playwright: "Playwright",
  selenium: "Selenium",
  cypress: "Cypress"
};

const languageLabels = {
  javascript: "JavaScript",
  python: "Python",
  java: "Java",
  csharp: "C#"
};

const presets = [
  { label: "Checkout", url: "https://app.example.com/checkout" },
  { label: "Signup", url: "https://app.example.com/signup" },
  { label: "Billing", url: "https://app.example.com/billing" }
];

function safeUrl(raw) {
  try {
    return new URL(raw);
  } catch {
    return new URL("https://app.example.com/checkout");
  }
}

function estimateFindings(target, options) {
  const seed = target.hostname.length + target.pathname.length;

  return [
    { label: "Forms", value: Math.max(1, (seed % 3) + 1) },
    { label: "Buttons", value: Math.max(3, (seed % 5) + 3) },
    { label: "Navigation", value: options.includeNavigation ? Math.max(2, (seed % 4) + 2) : 0 },
    { label: "Modals", value: options.includeModals ? (seed % 2 === 0 ? 1 : 2) : 0 }
  ];
}

function buildCode(target, framework, language, options) {
  const combos = {
    "playwright:javascript": `import { test, expect } from "@playwright/test";

test("generated checkout flow", async ({ page }) => {
  await page.goto("${target.href}");
  await page.getByRole("textbox").first().fill("qa@example.com");
  await page.getByRole("button").first().click();
  await expect(page.locator("body")).toBeVisible();
});

${options.includeNegative ? `test("invalid state is handled", async ({ page }) => {
  await page.goto("${target.href}");
  await page.getByRole("button").first().click();
  await expect(page.locator("text=/error|invalid|required/i")).toBeVisible();
});` : ""}`,
    "selenium:python": `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
driver.get("${target.href}")
driver.find_element(By.TAG_NAME, "input").send_keys("qa@example.com")
driver.find_elements(By.TAG_NAME, "button")[0].click()
assert driver.find_element(By.TAG_NAME, "body")
driver.quit()`,
    "selenium:java": `WebDriver driver = new ChromeDriver();
driver.get("${target.href}");
driver.findElement(By.tagName("input")).sendKeys("qa@example.com");
driver.findElements(By.tagName("button")).get(0).click();`,
    "playwright:csharp": `await page.GotoAsync("${target.href}");
await page.Locator("input").First.FillAsync("qa@example.com");
await page.Locator("button").First.ClickAsync();`,
    "cypress:javascript": `describe("generated flow", () => {
  it("covers the happy path", () => {
    cy.visit("${target.href}");
    cy.get("input").first().type("qa@example.com");
    cy.get("button").first().click();
  });
});`
  };

  return (
    combos[`${framework}:${language}`] ||
    `// ${frameworkLabels[framework]} + ${languageLabels[language]}
// AutoTestGen AI would generate a full suite for ${target.href}
// Suggested coverage:
// - form submission
// - button interactions
// - navigation checks
// - modal visibility
// - validation and negative paths`
  );
}

function buildSummary(target, findings, options) {
  const mapped = findings
    .filter((item) => item.value > 0)
    .map((item) => `${item.value} ${item.label.toLowerCase()}`)
    .join(", ");

  const extras = [];

  if (options.includeNegative) extras.push("negative validation");
  if (options.includeNavigation) extras.push("navigation coverage");
  if (options.includeModals) extras.push("modal handling");

  return `Scanned ${target.hostname}${target.pathname || "/"} and mapped ${mapped}. Suite includes ${extras.join(", ")}.`;
}

export function DemoGenerator() {
  const initialForm = {
    url: "https://app.example.com/checkout",
    framework: "playwright",
    language: "javascript",
    includeNegative: true,
    includeCi: true,
    includeModals: true,
    includeNavigation: true
  };

  const initialTarget = safeUrl(initialForm.url);
  const initialFindings = estimateFindings(initialTarget, initialForm);
  const initialStatus =
    buildSummary(initialTarget, initialFindings, initialForm) +
    " CI/CD note: run this suite in pull requests and nightly regression jobs.";

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(initialStatus);
  const [code, setCode] = useState(
    buildCode(initialTarget, initialForm.framework, initialForm.language, initialForm)
  );
  const [findings, setFindings] = useState(initialFindings);
  const [lastGeneratedAt, setLastGeneratedAt] = useState("Just now");

  function updateField(key, value) {
    setForm((current) => ({
      ...current,
      [key]: value
    }));
  }

  function applyGeneration(nextForm) {
    const target = safeUrl(nextForm.url);
    const nextFindings = estimateFindings(target, nextForm);
    const nextCode = buildCode(target, nextForm.framework, nextForm.language, nextForm);
    const summary = buildSummary(target, nextFindings, nextForm);
    const ciNote = nextForm.includeCi
      ? " CI/CD note: run this suite in pull requests and nightly regression jobs."
      : "";

    setFindings(nextFindings);
    setCode(nextCode);
    setStatus(summary + ciNote);
    setLastGeneratedAt("Just now");
  }

  function handleSubmit(event) {
    event.preventDefault();
    applyGeneration(form);
  }

  function useRecommendedSetup() {
    setForm(initialForm);
    applyGeneration(initialForm);
  }

  function downloadCode() {
    const extension =
      form.language === "python"
        ? "py"
        : form.language === "java"
          ? "java"
          : form.language === "csharp"
            ? "cs"
            : form.framework === "cypress"
              ? "cy.js"
              : "spec.js";

    const blob = new Blob([code], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `autotestgen-${form.framework}-${form.language}.${extension}`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <div className="demo-layout">
      <form className="glass-panel demo-control" onSubmit={handleSubmit}>
        <div className="panel-heading">
          <div>
            <p className="section-tag">Guided Setup</p>
            <h3>Generate your first suite preview</h3>
          </div>
          <span className="mini-label">Step 1 of 3</span>
        </div>

        <div className="setup-points">
          <article>
            <span className="mini-label">Use a preset</span>
            <strong>Start faster with a sample page</strong>
          </article>
          <article>
            <span className="mini-label">Keep defaults</span>
            <strong>Recommended options are already selected</strong>
          </article>
        </div>

        <div className="field">
          <label htmlFor="target-url">Target URL</label>
          <input
            id="target-url"
            type="url"
            value={form.url}
            onChange={(event) => updateField("url", event.target.value)}
            placeholder="https://app.example.com/checkout"
          />
          <small>Use any representative product route to simulate coverage discovery.</small>
        </div>

        <div className="preset-row">
          {presets.map((preset) => (
            <button
              className={`chip-button ${form.url === preset.url ? "active" : ""}`}
              key={preset.label}
              onClick={() => updateField("url", preset.url)}
              type="button"
            >
              {preset.label}
            </button>
          ))}
          <button className="chip-button" onClick={useRecommendedSetup} type="button">
            Use recommended
          </button>
        </div>

        <div className="two-col">
          <div className="field">
            <label htmlFor="framework">Framework</label>
            <select
              id="framework"
              value={form.framework}
              onChange={(event) => updateField("framework", event.target.value)}
            >
              <option value="playwright">Playwright</option>
              <option value="selenium">Selenium</option>
              <option value="cypress">Cypress</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="language">Language</label>
            <select
              id="language"
              value={form.language}
              onChange={(event) => updateField("language", event.target.value)}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="csharp">C#</option>
            </select>
          </div>
        </div>

        <div className="toggle-grid">
          <label className="choice-card">
            <input
              type="checkbox"
              checked={form.includeNegative}
              onChange={(event) => updateField("includeNegative", event.target.checked)}
            />
            <span>
              <strong>Negative tests</strong>
              <small>Catch validation and blocked paths.</small>
            </span>
          </label>
          <label className="choice-card">
            <input
              type="checkbox"
              checked={form.includeCi}
              onChange={(event) => updateField("includeCi", event.target.checked)}
            />
            <span>
              <strong>CI/CD notes</strong>
              <small>Include rollout guidance for pipelines.</small>
            </span>
          </label>
          <label className="choice-card">
            <input
              type="checkbox"
              checked={form.includeModals}
              onChange={(event) => updateField("includeModals", event.target.checked)}
            />
            <span>
              <strong>Modal coverage</strong>
              <small>Track dialogs and confirmation flows.</small>
            </span>
          </label>
          <label className="choice-card">
            <input
              type="checkbox"
              checked={form.includeNavigation}
              onChange={(event) => updateField("includeNavigation", event.target.checked)}
            />
            <span>
              <strong>Navigation flows</strong>
              <small>Capture route and page-transition behavior.</small>
            </span>
          </label>
        </div>

        <div className="generator-actions">
          <button className="button primary" type="submit">
            Generate suite preview
          </button>
          <span className="mini-label">Last generated: {lastGeneratedAt}</span>
        </div>

        <div className="status-message">{status}</div>
      </form>

      <div className="glass-panel output-panel">
        <div className="output-summary">
          <article>
            <span className="mini-label">Framework</span>
            <strong>{frameworkLabels[form.framework]}</strong>
          </article>
          <article>
            <span className="mini-label">Language</span>
            <strong>{languageLabels[form.language]}</strong>
          </article>
          <article>
            <span className="mini-label">Target host</span>
            <strong>{safeUrl(form.url).hostname}</strong>
          </article>
        </div>

        <div className="setup-points compact">
          <article>
            <span className="mini-label">What users get</span>
            <strong>Coverage summary before export</strong>
          </article>
          <article>
            <span className="mini-label">Next action</span>
            <strong>Download the suite and continue to dashboard</strong>
          </article>
        </div>

        <div className="finding-grid">
          {findings.map((finding) => (
            <article className="finding-card" key={finding.label}>
              <span className="metric-label">{finding.label}</span>
              <strong>{finding.value}</strong>
            </article>
          ))}
        </div>

        <div className="table-header">
          <div>
            <strong>
              {frameworkLabels[form.framework]} / {languageLabels[form.language]}
            </strong>
            <p className="code-caption">Generated suite preview with production-oriented defaults.</p>
          </div>
          <button className="button secondary" onClick={downloadCode} type="button">
            Download script
          </button>
        </div>

        <pre className="code-panel">{code}</pre>
      </div>
    </div>
  );
}
