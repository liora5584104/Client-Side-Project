/* Lists cost items for the selected month with original and converted amounts. */
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import { convertCurrency } from "../services/currencyService.js";

// Renders a table of cost records preserving their original currency.
export default function CostList({ costs, targetCurrency, rates }) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Cost Items
      </Typography>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Day</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Description</TableCell>
            <TableCell align="right">Original</TableCell>
            <TableCell align="right">In {targetCurrency}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {costs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} align="center">
                No cost items for this period.
              </TableCell>
            </TableRow>
          ) : (
            costs.map((item, idx) => {
              const converted = convertCurrency(item.sum, item.currency, targetCurrency, rates);
              return (
                <TableRow key={`${item.description}-${idx}`}>
                  <TableCell>{item.date?.day ?? "-"}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.description}</TableCell>
                  <TableCell align="right">
                    {item.sum} {item.currency}
                  </TableCell>
                  <TableCell align="right">
                    {converted.toFixed(2)} {targetCurrency}
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </Paper>
  );
}
