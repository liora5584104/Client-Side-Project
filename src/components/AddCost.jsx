/* Form component for adding new cost items with original currency. */
import { useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { SUPPORTED_CURRENCIES } from "../db.js";

const CATEGORIES = ["Food", "Car", "Education", "Housing", "Health", "Entertainment", "Other"];

// Renders the form to persist a cost item in localStorage.
export default function AddCost({ onAddCost }) {
  const [sum, setSum] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [category, setCategory] = useState("Food");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [savedNotice, setSavedNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSavedNotice("");

    const numericSum = Number(sum);
    if (!Number.isFinite(numericSum) || numericSum <= 0) {
      setError("Please enter a valid positive sum.");
      return;
    }

    try {
      onAddCost({
        sum: numericSum,
        currency,
        category,
        description: description.trim()
      });
      setSum("");
      setDescription("");
      setSavedNotice("Cost item saved.");
    } catch (err) {
      setError(err.message || "Failed to save cost item.");
    }
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Add New Cost Item
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Sum"
            type="number"
            inputProps={{ step: "0.01", min: "0.01" }}
            value={sum}
            onChange={(e) => setSum(e.target.value)}
            required
            fullWidth
          />
          <TextField
            select
            label="Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            fullWidth
          >
            {SUPPORTED_CURRENCIES.map((code) => (
              <MenuItem key={code} value={code}>
                {code}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            fullWidth
          >
            {CATEGORIES.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            fullWidth
          />
          {error && (
            <Typography color="error" variant="body2">
              {error}
            </Typography>
          )}
          {savedNotice && (
            <Typography color="success.main" variant="body2">
              {savedNotice}
            </Typography>
          )}
          <Button type="submit" variant="contained">
            Save Cost
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}
