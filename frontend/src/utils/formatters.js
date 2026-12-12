import { format, parseISO } from "date-fns";

export function formatCurrency(amount) {
    const numeric = Number(amount) || 0;
    return `${numeric.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })} ETB`;
}

export function formatEtb(amount) {
    const numeric = Number(amount) || 0;
    return `${numeric.toLocaleString("en-US")} ETB`;
}

export function formatCompactEtb(amount) {
    const numeric = Number(amount) || 0;
    if (numeric >= 1_000_000) {
        return `${(numeric / 1_000_000).toFixed(1)}M ETB`;
    }
    if (numeric >= 1_000) {
        return `${(numeric / 1_000).toFixed(0)}K ETB`;
    }
    return `${numeric} ETB`;
}

export function formatNumber(val) {
    return Number(val || 0).toLocaleString("en-US");
}

export function formatDate(date, formatStr = "MMM dd, yyyy") {
    if (!date) return "-";
    try {
        const parsed = typeof date === "string" ? parseISO(date) : date;
        return format(parsed, formatStr);
    } catch {
        return String(date);
    }
}

export function formatDateTime(date) {
    return formatDate(date, "MMM dd, yyyy HH:mm");
}