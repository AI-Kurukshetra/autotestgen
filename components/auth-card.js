"use client";

import Link from "next/link";
import { useState } from "react";
import { createBrowserSupabaseClient, hasSupabaseBrowserEnv } from "@/lib/supabase/client";

export function AuthCard() {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("builder@autotestgen.ai");
  const [password, setPassword] = useState("DemoPass123!");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const enabled = hasSupabaseBrowserEnv();
  const supabase = enabled ? createBrowserSupabaseClient() : null;

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!enabled || !supabase) {
      setMessage("Demo mode active. Add Supabase keys to enable real sign-in.");
      return;
    }

    if (mode === "signin") {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      setMessage("Signed in successfully. You can open the dashboard now.");
      return;
    }

    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password
    });

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    setMessage("Account created. Check your inbox if email confirmation is enabled.");
  }

  return (
    <section className="glass-panel auth-card">
      <div className="panel-heading">
        <div>
          <p className="section-tag">Access</p>
          <h2>{mode === "signin" ? "Sign in" : "Create account"}</h2>
        </div>
        <span className={`pill ${enabled ? "green" : "amber"}`}>
          {enabled ? "Supabase live" : "Demo mode"}
        </span>
      </div>
      <p className="section-copy">
        Use Supabase email auth for the live build. In demo mode, this screen still shows
        the intended user journey and keeps the app explorable.
      </p>

      <div className="setup-points compact">
        <article>
          <span className="mini-label">Fast path</span>
          <strong>Keep exploring in demo mode</strong>
        </article>
        <article>
          <span className="mini-label">Account value</span>
          <strong>Save scans, exports, and recommendations</strong>
        </article>
      </div>

      <div className="auth-mode-toggle" role="tablist" aria-label="Authentication mode">
        <button
          className={mode === "signin" ? "active" : ""}
          onClick={() => setMode("signin")}
          type="button"
        >
          Sign in
        </button>
        <button
          className={mode === "signup" ? "active" : ""}
          onClick={() => setMode("signup")}
          type="button"
        >
          Sign up
        </button>
      </div>

      <form className="demo-control" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <small>{enabled ? "Use your workspace credentials." : "Demo credentials are prefilled for presentation."}</small>
        </div>

        {message ? <div className="status-message">{message}</div> : null}
        {error ? <div className="status-message error">{error}</div> : null}

        <button className="button primary block" type="submit">
          {mode === "signin" ? "Continue" : "Create account"}
        </button>
        {!enabled ? (
          <Link className="button secondary block" href="/dashboard">
            Continue with demo workspace
          </Link>
        ) : null}
      </form>
    </section>
  );
}
