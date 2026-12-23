/* Top navigation bar for switching between CostManager sections. */
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";

const SECTIONS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "add", label: "Add Cost" },
  { id: "reports", label: "Reports & Charts" },
  { id: "settings", label: "Settings" }
];

// Renders the application navigation bar.
export default function Navbar({ activeSection, onSelectSection }) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Cost Manager
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          {SECTIONS.map((section) => (
            <Button
              key={section.id}
              color="inherit"
              variant={activeSection === section.id ? "outlined" : "text"}
              onClick={() => onSelectSection(section.id)}
            >
              {section.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
