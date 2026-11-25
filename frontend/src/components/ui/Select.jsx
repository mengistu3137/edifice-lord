import React from "react";

export function Select({
  label,
  error,
  helperText,
  options = [],
  id,
  className = "",
  placeholder = "Select an option",
  disabled = false,
  ...props
}) {
  const selectId =
    id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-xs font-bold text-text-primary"
        >
          {label}
        </label>
      )}

      <select
        id={selectId}
        disabled={disabled}
        className={`input-field cursor-pointer ${
          error
            ? "!border-red-400 !focus:border-red-500 !focus:ring-red-500/20"
            : "border-primary-100/60"
        } ${disabled ? "bg-primary-50/40 opacity-70 cursor-not-allowed" : ""} ${className}`}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error ? (
        <p className="text-xs font-medium text-red-600">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-text-secondary">{helperText}</p>
      ) : null}
    </div>
  );
}
