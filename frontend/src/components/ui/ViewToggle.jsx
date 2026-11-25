import React from "react";
import { LayoutGrid, List } from "lucide-react";

export function ViewToggle({ view, onViewChange }) {
  return (
    <div className="flex items-center p-1 bg-surface border border-primary-100/60 rounded-xl shadow-soft">
      <button
        type="button"
        onClick={() => onViewChange("table")}
        className={`p-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
          view === "table"
            ? "bg-primary-600 text-white shadow-soft"
            : "text-text-secondary hover:text-text-primary hover:bg-primary-50/50"
        }`}
        title="Table View"
      >
        <List className="w-4 h-4" />
        <span className="hidden sm:inline">Table</span>
      </button>

      <button
        type="button"
        onClick={() => onViewChange("grid")}
        className={`p-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
          view === "grid"
            ? "bg-primary-600 text-white shadow-soft"
            : "text-text-secondary hover:text-text-primary hover:bg-primary-50/50"
        }`}
        title="Grid View"
      >
        <LayoutGrid className="w-4 h-4" />
        <span className="hidden sm:inline">Grid</span>
      </button>
    </div>
  );
}
