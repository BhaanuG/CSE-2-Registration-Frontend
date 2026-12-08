// Where each year's portal and admin console live, and how the sign-in pages hand over to them.
// The admin base path is deliberately not linked from any student page.

export const ADMIN_BASE = "/9984HceU5iKyP5zC";

/** The first two digits of a student ID choose the year. */
export const YEARS = {
  y23: { key: "y23", label: "Y23", idPrefix: "23", home: "/y23/4-2/GBS.php" },
  y24: { key: "y24", label: "Y24", idPrefix: "24", home: "/y24/3-2/GBS.php" },
};

export const yearOfStudentId = (id) =>
  /^\d{10}$/.test(id) ? Object.values(YEARS).find((year) => id.startsWith(year.idPrefix)) || null : null;

export const adminConsolePath = (year, page = "Dashboard") => `${ADMIN_BASE}/${year}/${page}`;

/** Where a visitor with no session goes: the admin sign-in from admin pages, the student sign-in everywhere else. */
export const signInPathFor = (pathname) =>
  pathname === ADMIN_BASE || pathname.startsWith(`${ADMIN_BASE}/`) ? ADMIN_BASE : "/";

export const redirectToSignIn = () => window.location.replace(signInPathFor(window.location.pathname));

// The sign-in page opens a portal with a full page load. This flag (kept only for this tab) tells the
// portal that the student has just signed in, so it shows the registration guidelines once.
const JUST_SIGNED_IN = "klef-just-signed-in";
export const markJustSignedIn = () => {
  try {
    sessionStorage.setItem(JUST_SIGNED_IN, "1");
  } catch {}
};
export const takeJustSignedIn = () => {
  try {
    const flag = sessionStorage.getItem(JUST_SIGNED_IN) === "1";
    sessionStorage.removeItem(JUST_SIGNED_IN);
    return flag;
  } catch {
    return false;
  }
};
