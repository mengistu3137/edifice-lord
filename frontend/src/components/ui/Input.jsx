import React from "react";

export function Input({
  label,
  error,
  helperText,
  icon: Icon,
  id,
  className = "",
  disabled = false,
  ...props
}) {
  const inputId =
    id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-bold text-text-primary"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3 text-text-secondary pointer-events-none flex items-center">
            <Icon className="w-4 h-4" />
          </div>
        )}

        <input
          id={inputId}
          disabled={disabled}
          className={`input-field ${Icon ? "pl-9" : ""} ${
            error
              ? "!border-red-400 !focus:border-red-500 !focus:ring-red-500/20"
              : "border-primary-100/60"
          } ${disabled ? "bg-primary-50/40 opacity-70 cursor-not-allowed" : ""} ${className}`}
          {...props}
        />
      </div>

      {error ? (
        <p className="text-xs font-medium text-red-600">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-text-secondary">{helperText}</p>
      ) : null}
    </div>
  );
}
