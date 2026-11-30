import type { ThemeOptions } from "@mui/material/styles";

export const typography: ThemeOptions["typography"] = {
  fontFamily: "var(--font-geist-sans), system-ui, -apple-system, Segoe UI, sans-serif",
  h1: { fontSize: "2rem", fontWeight: 700 },
  h2: { fontSize: "1.5rem", fontWeight: 700 },
  h3: { fontSize: "1.25rem", fontWeight: 600 },
  button: { textTransform: "none", fontWeight: 600 },
};
