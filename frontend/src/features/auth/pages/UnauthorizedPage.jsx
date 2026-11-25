import React from "react";
import { useNavigate } from "react-router-dom";
import { ShieldAlert, ArrowLeft, LogOut } from "lucide-react";
import { Button } from "../../../components/ui/Button.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useAuthStore } from "../../../stores/auth.store.js";

export function UnauthorizedPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { user } = useAuthStore();

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="bg-surface rounded-2xl border border-red-200 shadow-soft-xl max-w-md w-full p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-text-primary">
            Access Restricted
          </h2>
          <p className="text-xs text-text-secondary leading-relaxed">
            Your current assigned role ({user?.roles?.join(", ") || "None"})
            does not have authorization to view or execute actions on this
            resource.
          </p>
        </div>

        <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <Button
            variant="outline"
            size="md"
            icon={ArrowLeft}
            onClick={() => navigate("/dashboard", { replace: true })}
            className="w-full sm:w-auto"
          >
            Dashboard
          </Button>

          <Button
            variant="ghost"
            size="md"
            icon={LogOut}
            onClick={logout}
            className="w-full sm:w-auto text-red-600 hover:bg-red-50"
          >
            Switch Account
          </Button>
        </div>
      </div>
    </div>
  );
}
