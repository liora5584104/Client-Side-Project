/* ES Module bridge for the vanilla localStorage db library. */
import "../db.js";

const globalDb = window.db;

export const SUPPORTED_CURRENCIES = globalDb.SUPPORTED_CURRENCIES;
export const DEFAULT_RATES = globalDb.DEFAULT_RATES;

// Opens the costs database in localStorage.
export function openCostsDB(databaseName, databaseVersion) {
  return globalDb.openCostsDB(databaseName, databaseVersion);
}
