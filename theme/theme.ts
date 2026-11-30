"use client";

import { createTheme } from "@mui/material/styles";
import { darkPalette, lightPalette } from "./palette";
import { typography } from "./typography";
import { components } from "./components";

// Single source of truth for design tokens (shared by MUI and Tailwind).
// Light/dark switch via data-mui-color-scheme on <html> (see ThemeToggle).
const theme = createTheme({
  cssVariables: { colorSchemeSelector: "data" },
  defaultColorScheme: "light",
  colorSchemes: {
    light: { palette: lightPalette },
    dark: { palette: darkPalette },
  },
  shape: { borderRadius: 8 },
  spacing: 8,
  typography,
  components,
});

export default theme;
