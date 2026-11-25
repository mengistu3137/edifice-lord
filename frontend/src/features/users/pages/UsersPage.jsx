import React, { useState } from "react";
import { useUsers } from "../hooks/useUsers.js";
import { useBranches } from "../../branches/hooks/useBranches.js";
import { useFactories } from "../../factories/hooks/useFactories.js";
import { UserModal } from "../components/UserModal.jsx";
import { PageHeader } from "../../../components/common/PageHeader.jsx";
import { ViewToggle } from "../../../components/ui/ViewToggle.jsx";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "../../../components/ui/Table.jsx";
import { Badge } from "../../../components/ui/Badge.jsx";
import { Button } from "../../../components/ui/Button.jsx";
import { Skeleton } from "../../../components/ui/Skeleton.jsx";
import { EmptyState } from "../../../components/ui/EmptyState.jsx";
import { ConfirmDialog } from "../../../components/feedback/ConfirmDialog.jsx";
import {
  UserPlus,
  Edit2,
  Users,
  Store,
  Factory,
  Shield,
  UserX,
  UserCheck,
} from "lucide-react";
import { formatDate } from "../../../lib/formatters.js";

export function UsersPage() {
  const [view, setView] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 1024
      ? "grid"
      : "table",
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userToToggleStatus, setUserToToggleStatus] = useState(null);

  const { users, isLoading, createUser, isCreating, updateUser, isUpdating } =
    useUsers();
  const { branches } = useBranches();
  const { factories } = useFactories();

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (data) => {
    if (editingUser) {
      await updateUser({ id: editingUser.id, data });
    } else {
      await createUser(data);
    }
    setIsModalOpen(false);
  };

  // Toggle user activation / deactivation status
  const handleToggleStatusConfirm = async () => {
    if (!userToToggleStatus) return;
    await updateUser({
      id: userToToggleStatus.id,
      data: { isActive: !userToToggleStatus.isActive },
    });
    setUserToToggleStatus(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Staff & User Management"
        subtitle="Provision organization credentials, assign roles, and map plant and store managers."
        actions={
          <div className="flex items-center gap-2">
            <ViewToggle view={view} onViewChange={setView} />
            <Button
              variant="primary"
              size="md"
              icon={UserPlus}
              onClick={() => {
                setEditingUser(null);
                setIsModalOpen(true);
              }}
            >
              Add Staff
            </Button>
          </div>
        }
      />

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : users.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No users found"
          description="Click Add Staff to provision users and managers for the organization."
        />
      ) : view === "table" ? (
        /* ---------------- TABLE VIEW (Desktop) ---------------- */
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Staff Member</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Location Assignment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Registered</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => {
              const roleName = u.roles?.[0]?.role?.name || "USER";
              const branch = u.branchAssignments?.[0]?.branch;
              const factory = u.factory;

              return (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="font-bold text-text-primary">
                      {u.firstName} {u.lastName}
                    </div>
                    <div className="text-xs text-text-secondary">{u.email}</div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        roleName === "SUPER_ADMIN" ? "primary" : "secondary"
                      }
                    >
                      {roleName}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {roleName === "FACTORY_MANAGER" && factory ? (
                      <span className="text-xs font-semibold text-text-primary flex items-center gap-1.5">
                        <Factory className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                        {factory.name} ({factory.code})
                      </span>
                    ) : branch ? (
                      <span className="text-xs font-semibold text-text-primary flex items-center gap-1.5">
                        <Store className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                        {branch.name} ({branch.code})
                      </span>
                    ) : roleName === "SUPER_ADMIN" ? (
                      <span className="text-xs font-semibold text-primary-700 flex items-center gap-1">
                        <Shield className="w-3.5 h-3.5" /> All Locations
                      </span>
                    ) : (
                      <span className="text-xs text-text-secondary italic">
                        Unassigned
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={u.isActive ? "success" : "danger"}>
                      {u.isActive ? "Active" : "Deactivated"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-text-secondary whitespace-nowrap">
                    {formatDate(u.createdAt)}
                  </TableCell>
                  <TableCell className="text-right space-x-1 whitespace-nowrap">
                    <Button
                      variant={u.isActive ? "ghost" : "outline"}
                      size="sm"
                      icon={u.isActive ? UserX : UserCheck}
                      onClick={() => setUserToToggleStatus(u)}
                      className={
                        u.isActive
                          ? "text-red-600 hover:bg-red-50"
                          : "text-emerald-700"
                      }
                      title={
                        u.isActive
                          ? "Deactivate account access"
                          : "Activate account access"
                      }
                    >
                      {u.isActive ? "Deactivate" : "Activate"}
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Edit2}
                      onClick={() => handleEdit(u)}
                    >
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      ) : (
        /* ---------------- GRID / CARD VIEW (Mobile Default) ---------------- */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {users.map((u) => {
            const roleName = u.roles?.[0]?.role?.name || "USER";
            const branch = u.branchAssignments?.[0]?.branch;
            const factory = u.factory;

            return (
              <div
                key={u.id}
                className="p-4 rounded-2xl bg-surface border border-primary-100/60 shadow-soft space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-text-primary">
                      {u.firstName} {u.lastName}
                    </h4>
                    <p className="text-xs text-text-secondary">{u.email}</p>
                  </div>
                  <Badge variant={u.isActive ? "success" : "danger"}>
                    {u.isActive ? "Active" : "Deactivated"}
                  </Badge>
                </div>

                <div className="pt-2 border-t border-primary-100/60 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-text-secondary flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5 text-primary-600" /> Role:
                    </span>
                    <span className="font-bold text-text-primary">
                      {roleName}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-text-secondary flex items-center gap-1">
                      {roleName === "FACTORY_MANAGER" ? (
                        <Factory className="w-3.5 h-3.5 text-primary-600" />
                      ) : (
                        <Store className="w-3.5 h-3.5 text-primary-600" />
                      )}
                      Location:
                    </span>
                    <span className="font-bold text-primary-700">
                      {roleName === "FACTORY_MANAGER" && factory
                        ? factory.name
                        : branch
                          ? branch.name
                          : roleName === "SUPER_ADMIN"
                            ? "All Locations"
                            : "Unassigned"}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2 border-t border-primary-100/60">
                  <Button
                    variant={u.isActive ? "ghost" : "outline"}
                    size="sm"
                    icon={u.isActive ? UserX : UserCheck}
                    onClick={() => setUserToToggleStatus(u)}
                    className={
                      u.isActive
                        ? "text-red-600 hover:bg-red-50 flex-1"
                        : "text-emerald-700 flex-1"
                    }
                  >
                    {u.isActive ? "Deactivate" : "Activate"}
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    icon={Edit2}
                    onClick={() => handleEdit(u)}
                    className="flex-1"
                  >
                    Edit Details
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* User Edit & Create Modal with both Branches and Factories */}
      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
        branches={branches}
        factories={factories}
        initialData={editingUser}
        isLoading={isCreating || isUpdating}
      />

      {/* Activate / Deactivate Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(userToToggleStatus)}
        onClose={() => setUserToToggleStatus(null)}
        onConfirm={handleToggleStatusConfirm}
        title={
          userToToggleStatus?.isActive
            ? "Deactivate Staff Account?"
            : "Reactivate Staff Account?"
        }
        description={
          userToToggleStatus?.isActive
            ? `Deactivating ${userToToggleStatus?.firstName} ${userToToggleStatus?.lastName} will immediately revoke their access and terminate any active sessions. They will not be able to log in.`
            : `Reactivating ${userToToggleStatus?.firstName} ${userToToggleStatus?.lastName} will restore their system login privileges and operational capabilities.`
        }
        confirmText={
          userToToggleStatus?.isActive ? "Deactivate User" : "Activate User"
        }
        variant={userToToggleStatus?.isActive ? "danger" : "primary"}
        isLoading={isUpdating}
      />
    </div>
  );
}
