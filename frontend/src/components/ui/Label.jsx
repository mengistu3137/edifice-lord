import React from "react";

export function Label({
  htmlFor,
  children,
  className = "",
  required = false,
  ...props
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-xs font-bold text-text-primary mb-1 select-none ${className}`}
      {...props}
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
}

export default Label;
