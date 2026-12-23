/* Displays the monthly report summary returned by db.getReport. */
import { Paper, Typography } from "@mui/material";
import CostList from "./CostList.jsx";

// Renders the report header, total sum, and item list for a month/year.
export default function MonthlyReport({ report, targetCurrency, rates }) {
  if (!report) {
    return null;
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Monthly Report - {report.month}/{report.year}
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
        Total: {report.total.sum} {report.total.currency}
      </Typography>
      <CostList costs={report.costs} targetCurrency={targetCurrency} rates={rates} />
    </Paper>
  );
}
