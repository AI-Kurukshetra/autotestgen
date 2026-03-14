import Link from "next/link";

function pillTone(status) {
  if (status === "stable" || status === "ready" || status === "healthy") {
    return "green";
  }

  if (status === "warning" || status === "draft" || status === "review") {
    return "amber";
  }

  return "rose";
}

export function DashboardShell({ data }) {
  const activeProjects = data.projects.filter((project) => project.status === "ready" || project.status === "stable").length;
  const topRecommendation = data.recommendations[0];

  return (
    <main className="dashboard-shell">
      <header className="dashboard-topbar">
        <Link className="brand" href="/">
          <span className="brand-mark">ATG</span>
          <span className="brand-copy">
            <strong>AutoTestGen AI</strong>
            <span>{data.sourceLabel}</span>
          </span>
        </Link>

        <div className="toolbar">
          <Link className="button secondary" href="/auth">
            Account
          </Link>
          <Link className="button primary" href="/">
            Back to site
          </Link>
        </div>
      </header>

      <section className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <div className="eyebrow-row">
            <p className="section-tag">Dashboard</p>
            <span className={`pill ${pillTone(data.workspace.health)}`}>{data.workspace.health}</span>
          </div>
          <h1>{data.user.name}, your automation pipeline is active.</h1>
          <p className="section-copy">
            Track generated suites, scan coverage, recent exports, and CI recommendations
            from one place.
          </p>
          <div className="dashboard-hero-notes">
            <article>
              <span className="mini-label">Source</span>
              <strong>{data.sourceLabel}</strong>
            </article>
            <article>
              <span className="mini-label">Active packs</span>
              <strong>{activeProjects} ready for delivery</strong>
            </article>
            <article>
              <span className="mini-label">Coverage focus</span>
              <strong>Checkout, onboarding, billing</strong>
            </article>
          </div>
        </div>
        <div className="glass-panel workspace-card">
          <span className="mini-label">Workspace overview</span>
          <strong>{data.workspace.name}</strong>
          <p className="section-copy">{data.workspace.summary}</p>
          <div className="panel-note">
            <strong>Pipeline note</strong>
            <span>{data.workspace.pipelineNote}</span>
          </div>
          <div className="quick-actions">
            <Link className="button primary" href="/#demo">
              New scan
            </Link>
            <Link className="button secondary" href="/auth">
              Manage access
            </Link>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="starter-grid dashboard-starter-grid">
          <article className="glass-card starter-card">
            <span>01</span>
            <h3>Generate a new suite</h3>
            <p>Start from the guided generator and use the recommended defaults.</p>
          </article>
          <article className="glass-card starter-card">
            <span>02</span>
            <h3>Review the priority item</h3>
            <p>{topRecommendation ? topRecommendation.title : "No pending recommendations."}</p>
          </article>
          <article className="glass-card starter-card">
            <span>03</span>
            <h3>Share with your team</h3>
            <p>Move the generated suite into QA review or CI once coverage looks right.</p>
          </article>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="stat-grid">
          {data.metrics.map((metric) => (
            <article className="kpi" key={metric.label}>
              <span className="metric-label">{metric.label}</span>
              <strong className="kpi-value">{metric.value}</strong>
              <span className="subtle">{metric.detail}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="dashboard-section dashboard-grid">
        <div className="table-card">
          <div className="table-header">
            <div>
              <h2>Recent Generated Suites</h2>
              <p className="section-copy">Latest scans and export-ready automation bundles.</p>
            </div>
            <span className={`pill ${pillTone(data.workspace.health)}`}>{data.workspace.health}</span>
          </div>

          {data.projects.map((project) => (
            <div className="table-row" key={project.id}>
              <div className="row-primary">
                <strong>{project.name}</strong>
                <p className="subtle">{project.url}</p>
              </div>
              <div className="row-meta">{project.framework}</div>
              <div className="row-meta">{project.language}</div>
              <div>
                <span className={`pill ${pillTone(project.status)}`}>{project.status}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="status-stack">
          <article className="status-card">
            <h2>Scan Coverage</h2>
            <ul className="list-table">
              {data.coverage.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong>
                  <span>{item.count}</span>
                  <small>{item.detail}</small>
                  <span className={`pill ${pillTone(item.status)}`}>{item.status}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="status-card">
            <h2>CI/CD Readiness</h2>
            <div className="activity-stack">
              {data.pipelineChecks.map((check) => (
                <div key={check.name}>
                  <strong>{check.name}</strong>
                  <p className="subtle">{check.detail}</p>
                  <span className={`pill ${pillTone(check.status)}`}>{check.status}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="dashboard-section dashboard-grid">
        <article className="activity-card">
          <div className="table-header">
            <div>
              <h2>Recent Activity</h2>
              <p className="section-copy">Product events and user actions from the last 24 hours.</p>
            </div>
          </div>
          <div className="activity-stack">
            {data.activity.map((item) => (
              <div key={item.id}>
                <strong>{item.title}</strong>
                <p className="subtle">{item.detail}</p>
                <span className="subtle">{item.when}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="activity-card">
          <div className="table-header">
            <div>
              <h2>Suggested Next Moves</h2>
              <p className="section-copy">High-value actions to improve coverage and launch readiness.</p>
            </div>
          </div>
          <ul className="list-table">
            {data.recommendations.map((item) => (
              <li key={item.id}>
                <strong>{item.title}</strong>
                <span>{item.owner}</span>
                <small>{item.detail}</small>
                <span className={`pill ${pillTone(item.status)}`}>{item.status}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
