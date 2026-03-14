import Link from "next/link";

export function LandingFooter() {
  return (
    <footer className="footer">
      <div className="footer-copy">
        <strong>AutoTestGen AI</strong>
        <p className="footer-note">
          Professional UI automation starts with faster discovery, clearer coverage, and
          exports that fit how teams actually ship software.
        </p>
      </div>
      <div className="toolbar">
        <Link className="button secondary" href="/auth">
          Try auth
        </Link>
        <Link className="button primary" href="/dashboard">
          Open dashboard
        </Link>
      </div>
    </footer>
  );
}
