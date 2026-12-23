/* Settings view for configuring and fetching currency exchange rates URL. */
import { useState } from "react";
import { Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { getRatesUrl, setRatesUrl } from "../services/currencyService.js";

// Renders the exchange rates URL configuration form.
export default function Settings({ rates, onRefreshRates }) {
  const [urlValue, setUrlValue] = useState(() => getRatesUrl());
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("");
    setError("");

    try {
      const savedUrl = setRatesUrl(urlValue);
      await onRefreshRates(savedUrl);
      setStatus("Exchange rates updated.");
    } catch (err) {
      setError(err.message || "Failed to update exchange rates.");
    }
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Exchange Rates Settings
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Exchange Rates JSON URL"
            value={urlValue}
            onChange={(e) => setUrlValue(e.target.value)}
            helperText="Expected JSON: { USD: 1, GBP: 0.6, EURO: 0.7, ILS: 3.4 }"
            fullWidth
          />
          <Button type="submit" variant="outlined">
            Save & Fetch Rates
          </Button>
          {status && (
            <Typography color="success.main" variant="body2">
              {status}
            </Typography>
          )}
          {error && (
            <Typography color="error" variant="body2">
              {error}
            </Typography>
          )}
          {rates && (
            <Typography variant="caption" color="text.secondary">
              Current rates (per 1 USD): USD={rates.USD}, GBP={rates.GBP}, EURO={rates.EURO}, ILS={rates.ILS}
            </Typography>
          )}
        </Stack>
      </Box>
    </Paper>
  );
}
