"use client";

import { useState } from "react";
import Brand from "@/shared/signin/Brand";
import PasswordInput from "@/shared/signin/PasswordInput";
import PasswordSupportModal from "@/shared/signin/PasswordSupportModal";
import { createRequest } from "@/shared/request";
import { markJustSignedIn, yearOfStudentId } from "@/shared/portal-paths";
import { useAutoClear } from "@/shared/useAutoClear";

// The first two digits of the ID choose the year, and that year's own API signs the student in.
export default function SignIn() {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPasswordSupport, setShowPasswordSupport] = useState(false);
  useAutoClear(error, () => setError(""));

  const submit = async (event) => {
    event.preventDefault();
    const year = yearOfStudentId(studentId);
    if (!year) return setError("Student ID not recognised. Use your 10-digit university ID.");
    if (!password) return setError("Enter your account password.");
    setError("");
    setSubmitting(true);
    try {
      await createRequest(year.key)("auth", { method: "POST", body: { username: studentId, password } });
      // A full page load, so the year's own stylesheet and app load. The year's portal picks the session up
      // from its cookie, shows the guidelines once, and opens the student's last page.
      markJustSignedIn();
      window.location.assign(year.home);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <main className="login-shell">
        <section className="login-context">
          <Brand />
          <div className="login-intro">
            <p className="eyebrow">CSE-2 · Student Portal</p>
            <h1>Academic Registration Portal</h1>
            <p>
              Select semester subjects, record faculty preferences, and maintain your student
              profile in one focused academic workspace.
            </p>
          </div>
        </section>
        <section className="login-panel">
          <div className="login-form-wrap">
            <div className="mobile-brand">
              <Brand />
            </div>
            <p className="eyebrow">Student access</p>
            <h2>Sign in to continue</h2>
            <form onSubmit={submit} className="login-form">
              <label>
                Student ID
                <input
                  inputMode="numeric"
                  autoComplete="username"
                  maxLength={10}
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value.replace(/\D/g, ""));
                    setPassword("");
                    setError("");
                  }}
                  placeholder="Enter Your Registration Number"
                />
              </label>

              <label>
                Password
                <PasswordInput
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your account password"
                  autoComplete="current-password"
                  required
                />
              </label>

              {error && <p className="form-error">{error}</p>}
              <button className="primary-btn wide" type="submit" disabled={submitting}>
                {submitting ? "Signing in…" : "Sign in"}
              </button>
            </form>
            <div className="login-help">
              <button
                type="button"
                onClick={() => setShowPasswordSupport(true)}
                className="text-blue-600 hover:text-blue-800 font-medium text-xs underline cursor-pointer bg-transparent border-0 p-0 ml-auto"
              >
                Reset password
              </button>
            </div>
          </div>
        </section>
      </main>

      {showPasswordSupport && <PasswordSupportModal onClose={() => setShowPasswordSupport(false)} />}

      <footer>
        <span>Koneru Lakshmaiah Education Foundation</span>
        <span />
        <span>Academic Registration Portal · CSE-2</span>
      </footer>
    </div>
  );
}
