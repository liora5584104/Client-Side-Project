/* Currency exchange service using Fetch API with localStorage caching. */
import { DEFAULT_RATES, SUPPORTED_CURRENCIES } from "../db.js";

const URL_STORAGE_KEY = "cost_manager_rates_url_v1";
const RATES_STORAGE_KEY = "cost_manager_rates_v1";

// Returns the configured rates URL or default static endpoint.
export function getRatesUrl() {
  return localStorage.getItem(URL_STORAGE_KEY) || "/rates.json";
}

// Persists a custom exchange rates URL in localStorage.
export function setRatesUrl(url) {
  const trimmed = (url || "").trim();
  if (!trimmed) {
    localStorage.removeItem(URL_STORAGE_KEY);
    return "/rates.json";
  }
  localStorage.setItem(URL_STORAGE_KEY, trimmed);
  return trimmed;
}

// Fetches exchange rates from server and caches them in localStorage.
export async function fetchExchangeRates(customUrl) {
  const targetUrl = (customUrl || getRatesUrl()).trim() || "/rates.json";
  const response = await fetch(targetUrl, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to fetch exchange rates (${response.status})`);
  }

  const data = await response.json();
  const normalized = {
    USD: Number(data.USD) || DEFAULT_RATES.USD,
    GBP: Number(data.GBP) || DEFAULT_RATES.GBP,
    EURO: Number(data.EURO) || DEFAULT_RATES.EURO,
    ILS: Number(data.ILS) || DEFAULT_RATES.ILS
  };

  localStorage.setItem(RATES_STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}

// Converts an amount between supported currencies based on USD parity.
export function convertCurrency(amount, fromCurrency, toCurrency, rates) {
  const activeRates = rates || DEFAULT_RATES;
  if (fromCurrency === toCurrency) {
    return Number(amount) || 0;
  }
  if (!SUPPORTED_CURRENCIES.includes(fromCurrency) || !SUPPORTED_CURRENCIES.includes(toCurrency)) {
    throw new Error("Unsupported currency conversion.");
  }
  const fromRate = activeRates[fromCurrency] || DEFAULT_RATES[fromCurrency];
  const toRate = activeRates[toCurrency] || DEFAULT_RATES[toCurrency];
  return (Number(amount) / fromRate) * toRate;
}
