import React from "react";
import { Loader2 } from "lucide-react";

export function Button({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  icon: Icon,
  className = "",
  type = "button",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-150 outline-none select-none disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 shadow-soft focus:ring-2 focus:ring-primary-500/20",
    secondary:
      "bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700 shadow-soft focus:ring-2 focus:ring-secondary-500/20",
    outline:
      "border-2 border-primary-500 text-primary-600 bg-surface hover:bg-primary-50 active:bg-primary-100 focus:ring-2 focus:ring-primary-500/20",
    ghost:
      "text-text-secondary hover:text-text-primary hover:bg-primary-50/60 active:bg-primary-100/60",
    danger:
      "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-soft focus:ring-2 focus:ring-red-500/20",
  };

  const sizes = {
    sm: "text-xs px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2.5 gap-2",
    lg: "text-base px-6 py-3 gap-2.5",
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      {children}
    </button>
  );
}
