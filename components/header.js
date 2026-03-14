import Link from "next/link";

export function LandingHeader({ compact = false }) {
  return (
    <header className="topbar">
      <Link className="brand" href="/">
        <span className="brand-mark">ATG</span>
        <span className="brand-copy">
          <strong>AutoTestGen AI</strong>
          <span>UI test generation for modern product teams</span>
        </span>
      </Link>

      <nav className="nav">
        {!compact && (
          <>
            <a href="/#problem">Problem</a>
            <a href="/#features">Features</a>
            <a href="/#demo">Demo</a>
            <a href="/#workflow">Workflow</a>
          </>
        )}
        <Link className="button ghost" href="/auth">
          Sign in
        </Link>
        <Link className="button primary" href="/dashboard">
          Open dashboard
        </Link>
      </nav>
    </header>
  );
}
