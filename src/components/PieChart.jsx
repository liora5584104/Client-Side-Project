/* Renders a Recharts pie chart of monthly costs grouped by category. */
import { useMemo } from "react";
import { Paper, Typography } from "@mui/material";
import { Cell, Pie, PieChart as RechartsPieChart, ResponsiveContainer, Tooltip } from "recharts";
import { convertCurrency } from "../services/currencyService.js";

const COLORS = ["#1976d2", "#2e7d32", "#ed6c02", "#9c27b0", "#0288d1", "#d32f2f", "#6d4c41"];

// Aggregates monthly costs by category in the selected currency.
export default function PieChart({ costs, targetCurrency, rates, year, month }) {
  const data = useMemo(() => {
    const totals = {};
    for (const item of costs) {
      const converted = convertCurrency(item.sum, item.currency, targetCurrency, rates);
      totals[item.category] = (totals[item.category] || 0) + converted;
    }
    return Object.entries(totals).map(([name, value]) => ({
      name,
      value: Number(value.toFixed(2))
    }));
  }, [costs, targetCurrency, rates]);

  return (
    <Paper sx={{ p: 3, height: 360 }}>
      <Typography variant="h6" gutterBottom>
        Categories Pie Chart ({month}/{year} in {targetCurrency})
      </Typography>
      <ResponsiveContainer width="100%" height="85%">
        <RechartsPieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={105} label>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </RechartsPieChart>
      </ResponsiveContainer>
    </Paper>
  );
}
