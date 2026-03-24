import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router";
import { getIsAuthenticated } from "../store/authSlice";

export default function ProtectedRoutes() {
  const isAuthenticated = useSelector(getIsAuthenticated);
  const location = useLocation();
  const skipRedirectPath =
    sessionStorage.getItem("skipRedirectPath") === "true";

  useEffect(() => {
    if (
      !isAuthenticated &&
      location.pathname !== "/login" &&
      !skipRedirectPath
    ) {
      sessionStorage.setItem("redirectAfterLogin", location.pathname);
    }
  }, [isAuthenticated, location.pathname, skipRedirectPath]);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  return <Outlet />;
}
