export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-copy">
        <div className="eyebrow-row">
          <p className="section-tag">Simple QA SaaS</p>
          <span className="hero-badge">Ready to use on first visit</span>
        </div>
        <h1>Generate UI test suites from any page in a few simple steps.</h1>
        <p className="section-copy">
          AutoTestGen AI gives teams a clear starting point for automation. Enter a page
          URL, choose your stack, review suggested coverage, and download a usable test
          draft without digging through setup screens.
        </p>

        <div className="toolbar">
          <a className="button primary" href="#demo">
            Start with a sample scan
          </a>
          <a className="button secondary" href="/dashboard">
            View sample dashboard
          </a>
        </div>

        <div className="hero-proof">
          <span>No heavy onboarding</span>
          <span>Framework-ready output</span>
          <span>Useful default coverage</span>
        </div>

        <div className="metric-grid">
          <article className="metric-card">
            <strong>3</strong>
            <span className="metric-label">frameworks supported</span>
          </article>
          <article className="metric-card">
            <strong>4</strong>
            <span className="metric-label">language targets per suite</span>
          </article>
          <article className="metric-card">
            <strong>1 flow</strong>
            <span className="metric-label">from landing page to generated preview</span>
          </article>
        </div>
      </div>

      <div className="hero-panel">
        <div className="glass-card signal-card">
          <div className="hero-panel-head">
            <div>
              <span className="mini-label">Quick start</span>
              <strong>What a new user does first</strong>
            </div>
            <span className="pill green">Healthy</span>
          </div>
          <div className="signal-grid">
            <div className="signal-row">
              <span>Step 1</span>
              <span>Paste a route like /checkout</span>
            </div>
            <div className="signal-row">
              <span>Step 2</span>
              <span>Pick Playwright, Selenium, or Cypress</span>
            </div>
            <div className="signal-row">
              <span>Step 3</span>
              <span>Download a ready-to-edit suite draft</span>
            </div>
          </div>
          <div className="pulse-strip" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="glass-card terminal-card">
          <div className="terminal-head">
            <span />
            <span />
            <span />
          </div>
          <pre>{`test("submits checkout form", async ({ page }) => {
  await page.goto("https://app.example.com/checkout");
  await page.getByLabel("Email").fill("qa@example.com");
  await page.getByRole("button", { name: "Pay now" }).click();
  await expect(page.getByText("Order confirmed")).toBeVisible();
});`}</pre>
        </div>

        <div className="hero-lane">
          <article>
            <span className="mini-label">Best for</span>
            <strong>QA teams, product engineers, and fast-moving startups</strong>
          </article>
          <article>
            <span className="mini-label">Outcome</span>
            <strong>Less setup time and clearer starting coverage</strong>
          </article>
        </div>
      </div>
    </section>
  );
}
