import type { ThemeOptions } from "@mui/material/styles";

export const components: ThemeOptions["components"] = {
  MuiButton: { defaultProps: { disableElevation: true } },
  MuiTextField: { defaultProps: { size: "small", fullWidth: true } },
  MuiCard: { defaultProps: { variant: "outlined" } },
  // Visible keyboard focus everywhere (WCAG).
  MuiButtonBase: {
    styleOverrides: {
      root: {
        "&:focus-visible": { outline: "2px solid currentColor", outlineOffset: 2 },
      },
    },
  },
};
