// The API lives on its own origin (see .env.example). In development it defaults to the local backend.
const API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE || (process.env.NODE_ENV === "development" ? "http://localhost:4000" : "")
).replace(/\/+$/, "");

/** JSON request to a year's portal API ({API_BASE}/{year}/portal-api/{path}). Throws an Error with a user-facing message. */
export const createRequest = (year) =>
  async function request(path, { body, ...options } = {}) {
    const res = await fetch(`${API_BASE}/${year}/portal-api/${path}`, {
      cache: "no-store",
      credentials: "include",
      ...options,
      ...(body ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {}),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => null) : null;
    if (!res?.ok || !data?.ok) {
      const error = new Error(data?.message || "Could not reach the portal. Check your connection and try again.");
      error.status = res?.status || 0;
      throw error;
    }
    return data;
  };
