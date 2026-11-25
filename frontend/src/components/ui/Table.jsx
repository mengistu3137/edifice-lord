import React from "react";

export function Table({ children, className = "" }) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-primary-100/60 bg-surface shadow-soft">
      <table
        className={`w-full text-left text-sm text-text-primary ${className}`}
      >
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children }) {
  return (
    <thead className="bg-primary-50/50 border-b border-primary-100/60">
      {children}
    </thead>
  );
}

export function TableBody({ children }) {
  return (
    <tbody className="divide-y divide-primary-100/60 bg-surface">
      {children}
    </tbody>
  );
}

export function TableRow({ children, className = "", ...props }) {
  return (
    <tr
      className={`hover:bg-primary-50/30 transition-colors ${className}`}
      {...props}
    >
      {children}
    </tr>
  );
}

export function TableHead({ children, className = "" }) {
  return (
    <th
      className={`px-4 py-3 text-xs font-bold text-text-secondary uppercase tracking-wider ${className}`}
    >
      {children}
    </th>
  );
}

export function TableCell({ children, className = "" }) {
  return (
    <td className={`px-4 py-3.5 text-sm align-middle ${className}`}>
      {children}
    </td>
  );
}
