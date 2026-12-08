import { createRequest } from "./request";
import { ADMIN_BASE, YEARS } from "./portal-paths";

/** Does this browser hold an admin session for the year? (Cookies are per year.) */
export async function hasAdminSession(year) {
  try {
    const data = await createRequest(year)("auth");
    return data.user?.role === "admin";
  } catch {
    return false;
  }
}

/** Ends the session in both years, then returns to the admin sign-in. */
export async function signOutAdmin() {
  await Promise.allSettled(Object.keys(YEARS).map((year) => createRequest(year)("auth", { method: "DELETE" })));
  window.location.assign(ADMIN_BASE);
}
