// frontend/src/lib/formatters.js
import { format, parseISO } from "date-fns";

// Diaspora exchange benchmark: 1 USD ~ 125 ETB (configurable)
export const ETB_TO_USD_RATE = 125;

export function formatCurrency(amount, currency = "ETB") {
  const numeric = Number(amount) || 0;
  if (currency === "USD") {
    const usd = numeric / ETB_TO_USD_RATE;
    return `$${usd.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })} USD`;
  }
  return `${numeric.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })} ETB`;
}

export function formatEtb(amount, currency = "ETB") {
  return formatCurrency(amount, currency);
}

export function formatPricePerSqm(monthlyRentEtb, areaSqm, currency = "ETB") {
  if (!areaSqm || areaSqm <= 0 || !monthlyRentEtb) return "—";
  const ratePerSqm = monthlyRentEtb / areaSqm;
  if (currency === "USD") {
    const usdPerSqm = ratePerSqm / ETB_TO_USD_RATE;
    return `$${usdPerSqm.toFixed(1)} / m²`;
  }
  return `${Math.round(ratePerSqm).toLocaleString("en-US")} ETB / m²`;
}

export function formatCompactEtb(amount, currency = "ETB") {
  const numeric = Number(amount) || 0;
  if (currency === "USD") {
    const usd = numeric / ETB_TO_USD_RATE;
    if (usd >= 1_000_000) return `$${(usd / 1_000_000).toFixed(1)}M USD`;
    if (usd >= 1_000) return `$${(usd / 1_000).toFixed(0)}K USD`;
    return `$${Math.round(usd)} USD`;
  }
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