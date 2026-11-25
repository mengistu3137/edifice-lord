import React from "react";

export function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse bg-primary-100/60 rounded-lg ${className}`}
    />
  );
}
