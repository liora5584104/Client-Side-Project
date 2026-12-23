/* Renders a Recharts bar chart of total costs across all 12 months of a year. */
import { useMemo } from "react";
import { Paper, Typography } from "@mui/material";
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { convertCurrency } from "../services/currencyService.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Aggregates annual costs per month in the selected currency.
export default function BarChart({ allCosts, targetCurrency, rates, year }) {
  const data = useMemo(() => {
    const totals = Array.from({ length: 12 }, (_, idx) => ({
      month: MONTHS[idx],
      total: 0
    }));

    for (const item of allCosts) {
      const d = item.date || {};
      if (d.year === year && d.month >= 1 && d.month <= 12) {
        const converted = convertCurrency(item.sum, item.currency, targetCurrency, rates);
        totals[d.month - 1].total += converted;
      }
    }

    return totals.map((row) => ({
      month: row.month,
      total: Number(row.total.toFixed(2))
    }));
  }, [allCosts, targetCurrency, rates, year]);

  return (
    <Paper sx={{ p: 3, height: 360 }}>
      <Typography variant="h6" gutterBottom>
        Annual Bar Chart ({year} in {targetCurrency})
      </Typography>
      <ResponsiveContainer width="100%" height="85%">
        <RechartsBarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" fill="#1976d2" />
        </RechartsBarChart>
      </ResponsiveContainer>
    </Paper>
  );
}
