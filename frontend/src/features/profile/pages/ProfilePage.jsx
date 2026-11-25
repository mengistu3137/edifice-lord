import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  updateProfileSchema,
  changePasswordSchema,
} from "../schemas/profile.schema.js";
import { profileApi } from "../api/profile.api.js";
import { useAuthStore } from "../../../stores/auth.store.js";
import { PageHeader } from "../../../components/common/PageHeader.jsx";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../../components/ui/Card.jsx";
import { Input } from "../../../components/ui/Input.jsx";
import { Button } from "../../../components/ui/Button.jsx";
import { Badge } from "../../../components/ui/Badge.jsx";
import {
  User,
  Lock,
  Mail,
  Phone,
  Shield,
  Store,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

export function ProfilePage() {
  const { user, setUser } = useAuthStore();

  // Profile Form
  const {
    register: regProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors, isSubmitting: isSubmittingProfile },
  } = useForm({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      phone: user?.phone || "",
    },
  });

  // Password Form
  const {
    register: regPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors, isSubmitting: isSubmittingPassword },
  } = useForm({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onUpdateProfile = async (values) => {
    try {
      const updated = await profileApi.updateProfile(values);
      setUser({ ...user, ...updated });
      toast.success("Personal details updated successfully");
    } catch (err) {
      toast.error(err.message || "Failed to update profile");
    }
  };

  const onChangePassword = async (values) => {
    try {
      await profileApi.changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      toast.success("Password changed successfully");
      resetPasswordForm();
    } catch (err) {
      toast.error(err.message || "Failed to change password");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader
        title="My Profile & Security"
        subtitle="Manage your personal details, review assigned roles, and update account security."
      />

      {/* Account Identity Card */}
      <div className="p-4 bg-surface rounded-2xl border border-primary-100/60 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white font-extrabold text-lg flex items-center justify-center shrink-0">
            {user?.firstName?.[0] || "U"}
          </div>
          <div>
            <h3 className="text-base font-bold text-text-primary">
              {user?.firstName} {user?.lastName}
            </h3>
            <span className="text-xs text-text-secondary flex items-center gap-1 mt-0.5">
              <Mail className="w-3.5 h-3.5" /> {user?.email}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="primary" className="gap-1">
            <Shield className="w-3 h-3" /> {user?.roles?.[0] || "User"}
          </Badge>
          {user?.branches?.length > 0 && (
            <Badge variant="neutral" className="gap-1">
              <Store className="w-3 h-3" /> {user.branches[0].name}
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Update Personal Information */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-primary-600" />
              <CardTitle>Personal Details</CardTitle>
            </div>
            <CardDescription>
              Update your public staff profile details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleProfileSubmit(onUpdateProfile)}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="First Name"
                  error={profileErrors.firstName?.message}
                  disabled={isSubmittingProfile}
                  {...regProfile("firstName")}
                />
                <Input
                  label="Last Name"
                  error={profileErrors.lastName?.message}
                  disabled={isSubmittingProfile}
                  {...regProfile("lastName")}
                />
              </div>

              <Input
                label="Email Address"
                value={user?.email || ""}
                disabled
                helperText="Email address is managed by organization administrators"
              />

              <Input
                label="Phone Number"
                placeholder="+251 911 000 000"
                icon={Phone}
                error={profileErrors.phone?.message}
                disabled={isSubmittingProfile}
                {...regProfile("phone")}
              />

              <div className="pt-2 flex justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  icon={CheckCircle2}
                  isLoading={isSubmittingProfile}
                >
                  Save Profile
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Change Account Password */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary-600" />
              <CardTitle>Security & Password</CardTitle>
            </div>
            <CardDescription>
              Change your account password regularly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handlePasswordSubmit(onChangePassword)}
              className="space-y-4"
            >
              <Input
                label="Current Password"
                type="password"
                placeholder="••••••••••••"
                error={passwordErrors.currentPassword?.message}
                disabled={isSubmittingPassword}
                {...regPassword("currentPassword")}
              />

              <Input
                label="New Password"
                type="password"
                placeholder="••••••••••••"
                error={passwordErrors.newPassword?.message}
                disabled={isSubmittingPassword}
                {...regPassword("newPassword")}
              />

              <Input
                label="Confirm New Password"
                type="password"
                placeholder="••••••••••••"
                error={passwordErrors.confirmPassword?.message}
                disabled={isSubmittingPassword}
                {...regPassword("confirmPassword")}
              />

              <div className="pt-2 flex justify-end">
                <Button
                  type="submit"
                  variant="outline"
                  size="md"
                  icon={CheckCircle2}
                  isLoading={isSubmittingPassword}
                >
                  Update Password
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
