import { createContext, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { request } from "../services/request";
import { hydrateStudent } from "../services/studentData";
import { hydrateAcademicData } from "../services/academicData";
import { HOME } from "../utils/routes";
import { redirectToSignIn, takeJustSignedIn } from "@/shared/portal-paths";
import { flushRegistration, hydrateRegistration } from "../services/registrationService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [showGuidelines, setShowGuidelines] = useState(false);

  // Pages only render once this succeeds, so they never see (or save) empty data.
  const open = useCallback((data) => {
    hydrateStudent(data.student);
    hydrateAcademicData({ buckets: data.buckets || [], faculty: data.faculty || [], allocations: data.allocations || [] });
    hydrateRegistration(data.student?.student_id, data.registration);
    setUser(data.user);
    setStatus("ready");
  }, []);

  const signedIn = useRef(false);
  const load = useCallback(async () => {
    // Students sign in at "/", not here. This address is only where that page sends them, so there is nothing to show before we know who this is.
    const onSignInPage = window.location.pathname === HOME;
    setStatus("loading");
    try {
      const data = await request("auth");
      if (signedIn.current) return;
      // The backend answers { user: null } when there is no session: go to the sign-in page.
      if (!data?.user) {
        takeJustSignedIn();
        return redirectToSignIn();
      }
      open(data);
      const justSignedIn = takeJustSignedIn();
      // A student sees the guidelines until they agree to them once (the backend remembers that). A backend
      // that does not report it yet: once after each sign-in, as before.
      const agreed = data.guidelinesAgreed ?? !justSignedIn;
      if (data.user.role === "student" && !agreed) setShowGuidelines(true);
    } catch (err) {
      takeJustSignedIn();
      // No session: go to the sign-in page ("/", or the admin sign-in for admin pages) instead of an error screen.
      if (onSignInPage || [401, 403].includes(err.status)) redirectToSignIn();
      else setStatus("error");
    }
  }, [open]);

  useEffect(() => {
    load();
  }, [load]);

  const value = useMemo(
    () => ({
      studentId: user?.username || null,
      user,
      showGuidelines,
      dismissGuidelines() {
        setShowGuidelines(false);
        // If this fails, the guidelines simply show again next time.
        request("guidelines", { method: "POST" }).catch(() => {});
      },
      signIn(data) {
        signedIn.current = true;
        setShowGuidelines(data.user?.role === "student" && data.guidelinesAgreed !== true);
        open(data);
      },
      async signOut() {
        if (!(await flushRegistration()) && !window.confirm("Your latest changes could not be saved. Sign out and lose them?")) return;
        await request("auth", { method: "DELETE" });
        signedIn.current = false;
        hydrateStudent(null);
        hydrateRegistration(null);
        setUser(null);
        setShowGuidelines(false);
      },
    }),
    [user, showGuidelines, open],
  );

  return (
    <AuthContext.Provider value={value}>
      {status === "ready" ? (
        children
      ) : (
        <div className="min-h-dvh flex flex-col items-center justify-center bg-slate-50 gap-2" role="status">
          <div className="text-xl font-black tracking-[0.22em] text-slate-900">K L E F</div>
          {status === "loading" ? (
            <div className="text-sm font-serif text-slate-500">Preparing Your Academic Workspace...</div>
          ) : (
            <>
              <div className="text-sm font-serif text-slate-600">The portal could not be reached.</div>
              <button type="button" className="primary-btn" onClick={load}>Try again</button>
            </>
          )}
        </div>
      )}
    </AuthContext.Provider>
  );
}
