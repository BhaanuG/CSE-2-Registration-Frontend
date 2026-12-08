"use client";

import { useState } from "react";
import Brand from "@/shared/signin/Brand";
import PasswordInput from "@/shared/signin/PasswordInput";
import { createRequest } from "@/shared/request";
import { adminConsolePath, YEARS } from "@/shared/portal-paths";
import { useAutoClear } from "@/shared/useAutoClear";

const FAILED = "Sign-in failed. Check your username and password.";

// One form signs in to both years. Each year that accepts the login keeps its own session (cookies are per year).
export default function AdminSignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  useAutoClear(error, () => setError(""));

  const submit = async (event) => {
    event.preventDefault();
    const name = username.trim().toLowerCase();
    if (!name || !password) return setError("Enter your username and password.");
    setError("");
    setSubmitting(true);
    const years = Object.keys(YEARS);
    const results = await Promise.allSettled(
      years.map((year) => createRequest(year)("auth", { method: "POST", body: { username: name, password } })),
    );
    const signedIn = [];
    await Promise.all(
      results.map(async (result, i) => {
        if (result.status !== "fulfilled") return;
        if (result.value.user?.role === "admin") return signedIn.push(years[i]);
        // Not an admin account: do not keep a student session from this form.
        await createRequest(years[i])("auth", { method: "DELETE" }).catch(() => {});
      }),
    );
    if (!signedIn.length) {
      const limited = results.find((r) => r.status === "rejected" && r.reason?.status === 429);
      setError(limited ? limited.reason.message : FAILED);
      return setSubmitting(false);
    }
    // Both years: open Y23 (the console has a Y23 / Y24 switch). One year: straight to that year's console.
    window.location.assign(adminConsolePath(years.find((year) => signedIn.includes(year))));
  };

  return (
    <div className="login-page">
      <main className="login-shell">
        <section className="login-context">
          <Brand />
          <div className="login-intro">
            <p className="eyebrow">CSE-2 · Administration</p>
            <h1>Academic Registration Portal</h1>
            <p>Administrator console for course, faculty and student records.</p>
          </div>
        </section>
        <section className="login-panel">
          <div className="login-form-wrap">
            <div className="mobile-brand">
              <Brand />
            </div>
            <p className="eyebrow">Administrator access</p>
            <h2>Sign in to continue</h2>
            <form onSubmit={submit} className="login-form">
              <label>
                Username
                <input
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your username"
                />
              </label>

              <label>
                Password
                <PasswordInput
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
              </label>

              {error && <p className="form-error">{error}</p>}
              <button className="primary-btn wide" type="submit" disabled={submitting}>
                {submitting ? "Signing in…" : "Sign in"}
              </button>
            </form>
          </div>
        </section>
      </main>
      <footer>
        <span>Koneru Lakshmaiah Education Foundation</span>
        <span />
        <span>Academic Registration Portal · CSE-2</span>
      </footer>
    </div>
  );
}
