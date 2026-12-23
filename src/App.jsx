/* Root React component connecting Navbar, Dashboard, localStorage DB, and exchange rates. */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Container } from "@mui/material";
import { DEFAULT_RATES, openCostsDB } from "./db.js";
import { fetchExchangeRates, getRatesUrl } from "./services/currencyService.js";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./components/Dashboard.jsx";

// Top-level application component.
export default function App() {
  const now = useMemo(() => new Date(), []);
  const dbInstance = useMemo(() => openCostsDB("costsdb", 1), []);

  const [activeSection, setActiveSection] = useState("dashboard");
  const [currency, setCurrency] = useState("USD");
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [rates, setRates] = useState(DEFAULT_RATES);
  const [refreshTick, setRefreshTick] = useState(0);

  const loadRates = useCallback(async (url) => {
    const fetched = await fetchExchangeRates(url || getRatesUrl());
    setRates(fetched);
    setRefreshTick((t) => t + 1);
    return fetched;
  }, []);

  useEffect(() => {
    loadRates().catch(() => {
      setRates(DEFAULT_RATES);
    });
  }, [loadRates]);

  function handleAddCost(cost) {
    dbInstance.addCost(cost);
    setRefreshTick((t) => t + 1);
  }

  const report = useMemo(() => {
    void refreshTick;
    return dbInstance.getReport(currency, year, month);
  }, [dbInstance, currency, year, month, refreshTick]);

  const allCosts = useMemo(() => {
    void refreshTick;
    return dbInstance.getAllCosts();
  }, [dbInstance, refreshTick]);

  return (
    <>
      <Navbar activeSection={activeSection} onSelectSection={setActiveSection} />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Dashboard
          activeSection={activeSection}
          report={report}
          allCosts={allCosts}
          currency={currency}
          year={year}
          month={month}
          rates={rates}
          onCurrencyChange={setCurrency}
          onYearChange={setYear}
          onMonthChange={setMonth}
          onAddCost={handleAddCost}
          onRefreshRates={loadRates}
        />
      </Container>
    </>
  );
}
