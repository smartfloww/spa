import { useSyncExternalStore } from "react";

// ============================================================
// ANILA — Currency support for foreign tourists in BGC
// ============================================================

export type CurrencyCode = "PHP" | "USD" | "EUR" | "JPY" | "AUD" | "KRW";

export interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  label: string;
  /** Approximate exchange rate: 1 PHP = rate * currency */
  rate: number;
  /** Round to this many decimals when formatting */
  decimals: number;
}

// Rates are static approximations — clearly noted in the UI as indicative only.
// The site is a fictional demo; in production these would be fetched from an FX API.
export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  PHP: { code: "PHP", symbol: "₱", label: "Philippine Peso", rate: 1, decimals: 0 },
  USD: { code: "USD", symbol: "$", label: "US Dollar", rate: 0.018, decimals: 2 },
  EUR: { code: "EUR", symbol: "€", label: "Euro", rate: 0.016, decimals: 2 },
  JPY: { code: "JPY", symbol: "¥", label: "Japanese Yen", rate: 2.65, decimals: 0 },
  AUD: { code: "AUD", symbol: "A$", label: "Australian Dollar", rate: 0.027, decimals: 2 },
  KRW: { code: "KRW", symbol: "₩", label: "Korean Won", rate: 24.1, decimals: 0 },
};

export const CURRENCY_LIST = Object.values(CURRENCIES);

const STORAGE_KEY = "anila-currency";
const DEFAULT_CURRENCY: CurrencyCode = "PHP";

// ── Internal mutable state + external store API ──

type Listener = () => void;

let currentCurrency: CurrencyCode = DEFAULT_CURRENCY;
const listeners = new Set<Listener>();

function notify() {
  for (const l of listeners) l();
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return currentCurrency;
}

/** Initialise from localStorage on the client (call once on app mount). */
export function initCurrencyFromStorage() {
  if (typeof window === "undefined") return;
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
    if (stored && CURRENCIES[stored]) {
      currentCurrency = stored;
      notify();
    }
  } catch {
    // ignore
  }
}

export function setCurrency(code: CurrencyCode) {
  if (!CURRENCIES[code]) return;
  if (currentCurrency === code) return;
  currentCurrency = code;
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // ignore
  }
  notify();
}

/** React hook — re-renders the component when currency changes. */
export function useCurrency(): CurrencyInfo {
  const code = useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_CURRENCY);
  return CURRENCIES[code];
}

/** Format a PHP price in the currently-selected currency. */
export function formatPrice(price: number): string {
  const info = CURRENCIES[currentCurrency];
  const converted = price * info.rate;
  const rounded = info.decimals === 0
    ? Math.round(converted)
    : Math.round(converted * Math.pow(10, info.decimals)) / Math.pow(10, info.decimals);
  const formatted = info.decimals === 0
    ? rounded.toLocaleString()
    : rounded.toLocaleString(undefined, { minimumFractionDigits: info.decimals, maximumFractionDigits: info.decimals });
  return `${info.symbol}${formatted}`;
}

/** Format with an explicit currency code suffix (used in tooltips / hover states). */
export function formatPriceWithCode(price: number): string {
  const info = CURRENCIES[currentCurrency];
  return `${formatPrice(price)} ${info.code}`;
}
