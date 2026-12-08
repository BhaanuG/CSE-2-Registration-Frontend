import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { getRegistration } from "../services/registrationService";
import { findStudentById } from "../services/studentData";
import { portalPath } from "../utils/routes";
import { adminConsolePath, redirectToSignIn } from "@/shared/portal-paths";

// This year no longer has its own sign-in screen: students sign in at "/". This address is where "/" sends
// them after signing in, so it opens their portal (resuming where they left off) or goes back to "/".
export default function Login() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return redirectToSignIn();
    if (user.role === "admin") return window.location.replace(adminConsolePath("y23"));
    const lastRoute = getRegistration(user.username).lastRoute;
    navigate(
      lastRoute?.startsWith(`/y23/4-2/${user.username}/`)
        ? lastRoute
        : portalPath(user.username, findStudentById(user.username)?.name, "overview"),
      { replace: true },
    );
  }, [user, navigate]);

  return null;
}
