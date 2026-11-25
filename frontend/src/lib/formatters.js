import { format, parseISO } from "date-fns";
import { env } from "../config/env.js";

/**
 * Formats a monetary number into Ethiopian Birr (ETB)
 * @param {number|string} amount
 * @returns {string} e.g. "2,450.50 ETB"
 */
export function formatCurrency(amount) {
  const numeric = Number(amount) || 0;
  const formattedNumber = new Intl.NumberFormat(env.VITE_DEFAULT_LOCALE, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numeric);

  return `${formattedNumber} ${env.VITE_CURRENCY_CODE}`;
}

/**
 * Formats item quantities cleanly with optional unit of measurement (UOM)
 * @param {number|string} quantity
 * @param {string} [uom='']
 * @returns {string} e.g. "150 PCS" or "12.50 KG"
 */
export function formatQuantity(quantity, uom = "") {
  const numeric = Number(quantity) || 0;
  const hasDecimals = numeric % 1 !== 0;

  const formatted = new Intl.NumberFormat(env.VITE_DEFAULT_LOCALE, {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(numeric);

  return uom ? `${formatted} ${uom}` : formatted;
}

/**
 * Formats an ISO date string to a display-ready date
 * @param {string|Date} date
 * @param {string} [formatStr='MMM dd, yyyy']
 * @returns {string}
 */
export function formatDate(date, formatStr = "MMM dd, yyyy") {
  if (!date) return "-";
  try {
    const parsed = typeof date === "string" ? parseISO(date) : date;
    return format(parsed, formatStr);
  } catch {
    return String(date);
  }
}

/**
 * Formats an ISO date string to date and time
 * @param {string|Date} date
 * @returns {string}
 */
export function formatDateTime(date) {
  return formatDate(date, "MMM dd, yyyy HH:mm");
}
