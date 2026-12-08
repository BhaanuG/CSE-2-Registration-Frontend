"use client";

import { useEffect } from "react";

/** Leaves the portal's router with a full page load (a different year's app, or a sign-in page). */
export default function FullRedirect({ to }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return null;
}
