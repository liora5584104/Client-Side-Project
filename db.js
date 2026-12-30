/* Vanilla localStorage database library for CostManager (global window.db). */
(function (global) {
  const SUPPORTED_CURRENCIES = ["USD", "ILS", "GBP", "EURO"];
  const DEFAULT_RATES = {
    USD: 1,
    GBP: 0.6,
    EURO: 0.7,
    ILS: 3.4
  };
  const RATES_STORAGE_KEY = "cost_manager_rates_v1";

  // Validates and normalizes supported currency codes.
  function normalizeCurrency(currency) {
    if (typeof currency !== "string") {
      throw new Error("Currency must be a non-empty string.");
    }
    const normalized = currency.trim().toUpperCase();
    if (!SUPPORTED_CURRENCIES.includes(normalized)) {
      throw new Error(`Unsupported currency: ${currency}`);
    }
    return normalized;
  }

  // Loads cached exchange rates from localStorage when available.
  function getStoredRates() {
    try {
      const raw = global.localStorage.getItem(RATES_STORAGE_KEY);
      if (!raw) {
        return DEFAULT_RATES;
      }
      const parsed = JSON.parse(raw);
      return {
        USD: Number(parsed.USD) || DEFAULT_RATES.USD,
        GBP: Number(parsed.GBP) || DEFAULT_RATES.GBP,
        EURO: Number(parsed.EURO) || DEFAULT_RATES.EURO,
        ILS: Number(parsed.ILS) || DEFAULT_RATES.ILS
      };
    } catch (err) {
      return DEFAULT_RATES;
    }
  }

  // Converts an amount using rates where 1 USD equals rates[currency].
  function convertAmount(amount, fromCurrency, toCurrency, rates) {
    const from = normalizeCurrency(fromCurrency);
    const to = normalizeCurrency(toCurrency);
    if (from === to) {
      return amount;
    }
    const fromRate = rates[from] || DEFAULT_RATES[from];
    const toRate = rates[to] || DEFAULT_RATES[to];
    return (amount / fromRate) * toRate;
  }

  // Builds the localStorage key for a database name and version.
  function buildStorageKey(databaseName, databaseVersion) {
    return `${databaseName}_v${databaseVersion}`;
  }

  // Reads all cost records stored for a database key.
  function readRecords(storageKey) {
    const raw = global.localStorage.getItem(storageKey);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  }

  // Writes all cost records back to localStorage.
  function writeRecords(storageKey, records) {
    global.localStorage.setItem(storageKey, JSON.stringify(records));
  }

  // Opens or initializes a costs database wrapper backed by localStorage.
  function openCostsDB(databaseName, databaseVersion) {
    if (typeof databaseName !== "string" || databaseName.trim() === "") {
      throw new Error("Database name must be a non-empty string.");
    }
    const versionNumber = Number(databaseVersion);
    if (!Number.isFinite(versionNumber) || versionNumber <= 0) {
      throw new Error("Database version must be a positive number.");
    }

    const storageKey = buildStorageKey(databaseName.trim(), versionNumber);
    if (global.localStorage.getItem(storageKey) === null) {
      writeRecords(storageKey, []);
    }

    return {
      name: databaseName.trim(),
      version: versionNumber,

      // Adds a new cost item with its original currency and current date.
      addCost(cost) {
        if (!cost || typeof cost !== "object") {
          throw new Error("Cost item must be an object.");
        }

        const sum = Number(cost.sum);
        if (!Number.isFinite(sum)) {
          throw new Error("Cost sum must be a valid number.");
        }

        const currency = normalizeCurrency(cost.currency);
        const category = String(cost.category || "").trim();
        const description = String(cost.description || "").trim();

        if (!category) {
          throw new Error("Cost category is required.");
        }

        const now = new Date();
        const record = {
          sum,
          currency,
          category,
          description,
          date: {
            year: now.getFullYear(),
            month: now.getMonth() + 1,
            day: now.getDate()
          }
        };

        const records = readRecords(storageKey);
        records.push(record);
        writeRecords(storageKey, records);

        return {
          sum: record.sum,
          currency: record.currency,
          category: record.category,
          description: record.description
        };
      },

      // Returns a detailed report for the requested currency, year, and month.
      getReport(currency, year, month) {
        const targetCurrency = normalizeCurrency(currency);
        const now = new Date();
        const targetYear = year === undefined ? now.getFullYear() : Number(year);
        const targetMonth = month === undefined ? now.getMonth() + 1 : Number(month);
        const rates = getStoredRates();

        const records = readRecords(storageKey);
        const matchingCosts = [];
        let totalSum = 0;

        for (let i = 0; i < records.length; i += 1) {
          const item = records[i];
          const itemDate = item.date || {};
          if (itemDate.year === targetYear && itemDate.month === targetMonth) {
            matchingCosts.push({
              sum: item.sum,
              currency: item.currency,
              category: item.category,
              description: item.description,
              date: { day: itemDate.day }
            });
            totalSum += convertAmount(item.sum, item.currency, targetCurrency, rates);
          }
        }

        return {
          year: targetYear,
          month: targetMonth,
          costs: matchingCosts,
          total: {
            currency: targetCurrency,
            sum: Number(totalSum.toFixed(2))
          }
        };
      },

      // Returns all stored costs for annual charts and list views.
      getAllCosts() {
        return readRecords(storageKey).map((item) => ({
          sum: item.sum,
          currency: item.currency,
          category: item.category,
          description: item.description,
          date: item.date ? { ...item.date } : { year: 0, month: 0, day: 0 }
        }));
      }
    };
  }

  global.db = {
    openCostsDB,
    SUPPORTED_CURRENCIES,
    DEFAULT_RATES
  };
})(typeof window !== "undefined" ? window : globalThis);
