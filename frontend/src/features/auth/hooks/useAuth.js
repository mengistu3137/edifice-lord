import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { authApi } from "../api/auth.api.js";
import { useAuthStore } from "../../../stores/auth.store.js";
import { useBranchStore } from "../../../stores/branch.store.js";
import { STORAGE_KEYS } from "../../../lib/constants.js";

export function useAuth() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const { setSession, logout: storeLogout } = useAuthStore();
  const { setActiveBranchId } = useBranchStore();

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      const { user, accessToken, refreshToken } = data;

      // 1. Update in-memory session
      setSession({ user, accessToken, refreshToken });

      // 2. Default active branch context if assigned
      if (user.branches && user.branches.length > 0) {
        setActiveBranchId(user.branches[0].id);
      }

      toast.success(`Welcome back, ${user.firstName}!`);

      // 3. Redirect to requested protected page or default dashboard
      const origin = location.state?.from?.pathname || "/dashboard";
      navigate(origin, { replace: true });
    },
    onError: (error) => {
      toast.error(
        error.message || "Login failed. Please check your credentials.",
      );
    },
  });

  const logout = async () => {
    const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    try {
      if (refreshToken) {
        await authApi.logout(refreshToken);
      }
    } catch (err) {
      console.warn("Backend logout notification failed:", err);
    } finally {
      storeLogout();
      queryClient.clear();
      toast.success("Signed out successfully");
      navigate("/login", { replace: true });
    }
  };

  return {
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    logout,
  };
}
