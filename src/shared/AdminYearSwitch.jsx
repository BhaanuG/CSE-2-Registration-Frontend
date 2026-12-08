"use client";

import { useEffect, useState } from "react";
import { adminConsolePath, YEARS } from "./portal-paths";
import { hasAdminSession } from "./admin-session";

/**
 * Y23 / Y24 switch in the admin shell. Each year is its own app with its own session, so switching is a full
 * page load to the other year's same page. Without a session for that year the button is disabled.
 */
export default function AdminYearSwitch({ year, page }) {
  const [sessions, setSessions] = useState({ y23: null, y24: null }); // null = still checking

  useEffect(() => {
    let live = true;
    Object.keys(YEARS).forEach((key) => {
      if (key === year) return setSessions((all) => ({ ...all, [key]: true }));
      hasAdminSession(key).then((ok) => live && setSessions((all) => ({ ...all, [key]: ok })));
    });
    return () => {
      live = false;
    };
  }, [year]);

  return (
    <div className="admin-year-switch" role="group" aria-label="Year">
      {Object.values(YEARS).map(({ key, label }) => {
        const current = key === year;
        const unavailable = !current && sessions[key] !== true;
        const title = current
          ? `Showing ${label}`
          : sessions[key] === null
            ? `Checking the ${label} session`
            : unavailable
              ? `No ${label} session. Sign in again to use ${label}.`
              : `Switch to ${label}`;
        return (
          <button
            key={key}
            type="button"
            className={`admin-year-option${current ? " active" : ""}`}
            aria-pressed={current}
            aria-disabled={unavailable || undefined}
            title={title}
            onClick={() => {
              if (!current && !unavailable) window.location.assign(adminConsolePath(key, page));
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
