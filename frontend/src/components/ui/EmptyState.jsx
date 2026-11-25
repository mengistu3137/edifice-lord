import React from "react";
import { PackageOpen } from "lucide-react";

export function EmptyState({
  icon: Icon = PackageOpen,
  title = "No records found",
  description = "There are no items matching this criteria at this time.",
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-surface rounded-2xl border border-primary-100/60 shadow-soft">
      <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-3">
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="text-base font-bold text-text-primary">{title}</h4>
      <p className="text-xs text-text-secondary max-w-sm mt-1 mb-4">
        {description}
      </p>
      {action}
    </div>
  );
}
