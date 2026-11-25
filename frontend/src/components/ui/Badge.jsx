import React from "react";

export function Badge({
  children,
  variant = "neutral",
  size = "md",
  className = "",
}) {
  const variants = {
    neutral: "bg-primary-50 text-text-secondary border-primary-100",
    primary: "bg-primary-50 text-primary-700 border-primary-200",
    secondary: "bg-secondary-50 text-secondary-700 border-secondary-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    danger: "bg-red-50 text-red-700 border-red-200",
  };

  const sizes = {
    sm: "text-[10px] px-2 py-0.5",
    md: "text-xs px-2.5 py-1",
  };

  return (
    <span
      className={`inline-flex items-center font-bold rounded-full border ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}
