/* Main dashboard orchestrating filters, add cost, report, charts, and settings. */
import { Grid, MenuItem, Stack, TextField } from "@mui/material";
import { SUPPORTED_CURRENCIES } from "../db.js";
import AddCost from "./AddCost.jsx";
import MonthlyReport from "./MonthlyReport.jsx";
import PieChart from "./PieChart.jsx";
import BarChart from "./BarChart.jsx";
import Settings from "./Settings.jsx";

// Renders the active section of CostManager.
export default function Dashboard({
  activeSection,
  report,
  allCosts,
  currency,
  year,
  month,
  rates,
  onCurrencyChange,
  onYearChange,
  onMonthChange,
  onAddCost,
  onRefreshRates
}) {
  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          select
          label="Currency"
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value)}
          sx={{ minWidth: 140 }}
        >
          {SUPPORTED_CURRENCIES.map((code) => (
            <MenuItem key={code} value={code}>
              {code}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Year"
          type="number"
          value={year}
          onChange={(e) => onYearChange(Number(e.target.value))}
          sx={{ width: 130 }}
        />
        <TextField
          select
          label="Month"
          value={month}
          onChange={(e) => onMonthChange(Number(e.target.value))}
          sx={{ width: 130 }}
        >
          {Array.from({ length: 12 }, (_, idx) => idx + 1).map((m) => (
            <MenuItem key={m} value={m}>
              {m}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      {activeSection === "add" && <AddCost onAddCost={onAddCost} />}

      {activeSection === "settings" && <Settings rates={rates} onRefreshRates={onRefreshRates} />}

      {activeSection === "reports" && (
        <Stack spacing={3}>
          <MonthlyReport report={report} targetCurrency={currency} rates={rates} />
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <PieChart
                costs={report.costs}
                targetCurrency={currency}
                rates={rates}
                year={year}
                month={month}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <BarChart
                allCosts={allCosts}
                targetCurrency={currency}
                rates={rates}
                year={year}
              />
            </Grid>
          </Grid>
        </Stack>
      )}

      {activeSection === "dashboard" && (
        <Stack spacing={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={5}>
              <AddCost onAddCost={onAddCost} />
            </Grid>
            <Grid item xs={12} md={7}>
              <MonthlyReport report={report} targetCurrency={currency} rates={rates} />
            </Grid>
          </Grid>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <PieChart
                costs={report.costs}
                targetCurrency={currency}
                rates={rates}
                year={year}
                month={month}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <BarChart
                allCosts={allCosts}
                targetCurrency={currency}
                rates={rates}
                year={year}
              />
            </Grid>
          </Grid>
          <Settings rates={rates} onRefreshRates={onRefreshRates} />
        </Stack>
      )}
    </Stack>
  );
}
