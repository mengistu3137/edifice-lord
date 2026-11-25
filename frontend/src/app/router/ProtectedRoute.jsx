import React, { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../../stores/auth.store.js";
import { authApi } from "../../features/auth/api/auth.api.js";
import { STORAGE_KEYS } from "../../lib/constants.js";

export function ProtectedRoute() {
  const location = useLocation();
  const { isAuthenticated, isHydrating, setSession, setHydrating, logout } =
    useAuthStore();

  useEffect(() => {
    async function restoreSession() {
      const storedRefreshToken = localStorage.getItem(
        STORAGE_KEYS.REFRESH_TOKEN,
      );

      if (!storedRefreshToken) {
        setHydrating(false);
        return;
      }

      try {
        // Execute silent token refresh rotation on hard page reload
        const { accessToken, refreshToken: newRefresh } =
          await authApi.refresh(storedRefreshToken);

        // Store access token so subsequent /auth/me call succeeds
        useAuthStore.getState().setAccessToken(accessToken);

        const user = await authApi.getMe();

        setSession({
          user,
          accessToken,
          refreshToken: newRefresh || storedRefreshToken,
        });
      } catch (err) {
        console.warn("Session restoration failed:", err);
        logout();
      } finally {
        setHydrating(false);
      }
    }

    if (!isAuthenticated && isHydrating) {
      restoreSession();
    }
  }, [isAuthenticated, isHydrating, setSession, setHydrating, logout]);

  if (isHydrating) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          <span className="text-xs font-bold text-text-secondary tracking-wide uppercase">
            Verifying Session...
          </span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
