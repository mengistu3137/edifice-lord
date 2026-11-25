import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userCreateSchema, userUpdateSchema } from "../schemas/users.schema.js";
import { Modal } from "../../../components/ui/Modal.jsx";
import { Input } from "../../../components/ui/Input.jsx";
import { Select } from "../../../components/ui/Select.jsx";
import { Button } from "../../../components/ui/Button.jsx";
import { Factory, Store, Shield } from "lucide-react";

export function UserModal({
  isOpen,
  onClose,
  onSubmit,
  branches = [],
  factories = [],
  initialData = null,
  isLoading = false,
}) {
  const isEditing = Boolean(initialData);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(isEditing ? userUpdateSchema : userCreateSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      phone: "",
      roleName: "BRANCH_MANAGER",
      branchId: "",
      factoryId: "",
      isActive: true,
    },
  });

  const selectedRole = watch("roleName");
  const isFactoryRole = selectedRole === "FACTORY_MANAGER";
  const isBranchRole =
    selectedRole === "BRANCH_MANAGER" || selectedRole === "BRANCH_SUPERVISOR";

  useEffect(() => {
    if (initialData) {
      reset({
        firstName: initialData.firstName,
        lastName: initialData.lastName,
        email: initialData.email,
        phone: initialData.phone || "",
        roleName: initialData.roles?.[0]?.role?.name || "BRANCH_MANAGER",
        branchId: initialData.branchAssignments?.[0]?.branch?.id || "",
        factoryId: initialData.factory?.id || initialData.factoryId || "",
        isActive: initialData.isActive,
      });
    } else {
      reset({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phone: "",
        roleName: "BRANCH_MANAGER",
        branchId: branches[0]?.id || "",
        factoryId: factories[0]?.id || "",
        isActive: true,
      });
    }
  }, [initialData, branches, factories, reset, isOpen]);

  const handleFormSubmit = async (values) => {
    const payload = { ...values };

    // Clean up payloads depending on selected role
    if (!isBranchRole) {
      delete payload.branchId;
    }
    if (!isFactoryRole) {
      delete payload.factoryId;
    }

    await onSubmit(payload);
    onClose();
  };

  const roleOptions = [
    { label: "Super Administrator (All Access)", value: "SUPER_ADMIN" },
    {
      label: "Factory Manager",
      value: "FACTORY_MANAGER",
    },
    {
      label: "Branch Manager",
      value: "BRANCH_MANAGER",
    },
    { label: "Branch Supervisor", value: "BRANCH_SUPERVISOR" },
  ];

  const branchOptions = branches.map((b) => ({
    label: `${b.name}`,
    value: b.id,
  }));

  const factoryOptions = factories.map((f) => ({
    label: `${f.name} `,
    value: f.id,
  }));

  const footerActions = (
    <div className="flex items-center justify-end gap-2.5">
      <Button variant="ghost" size="md" onClick={onClose} disabled={isLoading}>
        Cancel
      </Button>
      <Button
        type="submit"
        form="user-form"
        variant="primary"
        size="md"
        isLoading={isLoading}
      >
        {isEditing ? "Save Changes" : "Create Staff Member"}
      </Button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Edit Staff Member" : "Provision Staff Account"}
      description="Manage role-based permissions and assign operational plant or store locations."
      size="md"
      footer={footerActions}
    >
      <form
        id="user-form"
        onSubmit={handleSubmit(handleFormSubmit)}
        className="space-y-4 pt-1"
      >
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="First Name"
            placeholder="Frank"
            error={errors.firstName?.message}
            disabled={isLoading}
            {...register("firstName")}
          />
          <Input
            label="Last Name"
            placeholder="Baker"
            error={errors.lastName?.message}
            disabled={isLoading}
            {...register("lastName")}
          />
        </div>

        <Input
          label="Email Address"
          type="email"
          placeholder="frank@goldencrust.com"
          error={errors.email?.message}
          disabled={isLoading || isEditing}
          {...register("email")}
        />

        {!isEditing && (
          <Input
            label="Password"
            type="password"
            placeholder="••••••••••••"
            error={errors.password?.message}
            disabled={isLoading}
            {...register("password")}
          />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Phone (Optional)"
            placeholder="+251 911 000 000"
            error={errors.phone?.message}
            disabled={isLoading}
            {...register("phone")}
          />

          <Select
            label="System Role"
            options={roleOptions}
            error={errors.roleName?.message}
            disabled={isLoading}
            {...register("roleName")}
          />
        </div>

        {/* Dynamic Assignment: Factory Selection */}
        {isFactoryRole && (
          <div className="p-3 bg-primary-50/40 rounded-xl border border-primary-200 space-y-2 animate-menu-in">
            <div className="flex items-center gap-1.5 text-xs font-bold text-primary-700">
              <Factory className="w-4 h-4" />
              <span>Factory Assignment</span>
            </div>
            <Select
              label="Assigned Manufacturing Factory"
              options={factoryOptions}
              error={errors.factoryId?.message}
              disabled={isLoading}
              placeholder="Select Manufacturing Plant..."
              {...register("factoryId")}
            />
          </div>
        )}

        {/* Dynamic Assignment: Branch Selection */}
        {isBranchRole && (
          <div className="p-3 bg-primary-50/40 rounded-xl border border-primary-200 space-y-2 animate-menu-in">
            <div className="flex items-center gap-1.5 text-xs font-bold text-primary-700">
              <Store className="w-4 h-4" />
              <span>Branch Assignment</span>
            </div>
            <Select
              label="Assigned Operating Branch"
              options={branchOptions}
              error={errors.branchId?.message}
              disabled={isLoading}
              placeholder="Select Branch Store..."
              {...register("branchId")}
            />
          </div>
        )}

        {/* Super Admin Notice */}
        {selectedRole === "SUPER_ADMIN" && (
          <div className="p-3 bg-primary-50/30 rounded-xl border border-primary-100/60 text-xs text-text-secondary flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary-600 shrink-0" />
            <span>
              Super Administrators hold unrestricted access across all factories
              and branches.
            </span>
          </div>
        )}
      </form>
    </Modal>
  );
}
