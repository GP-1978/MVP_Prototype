"use client";

import { useColorScheme } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

export function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();
  if (!mode) return <IconButton aria-label="Toggle theme" disabled />;
  const effective = mode === "system" ? systemMode : mode;
  const next = effective === "dark" ? "light" : "dark";
  return (
    <IconButton aria-label={`Switch to ${next} theme`} onClick={() => setMode(next)}>
      {effective === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
    </IconButton>
  );
}
