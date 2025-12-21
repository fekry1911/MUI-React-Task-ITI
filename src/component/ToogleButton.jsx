import { IconButton, Tooltip } from "@mui/material";
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeCntext/ThemeProvider";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

export default function ToogleButton() {
  const { toggleTheme, mode } = useContext(ThemeContext);

  return (
    <Tooltip title={`Switch to ${mode === "light" ? "Dark" : "Light"} Mode`}>
      <IconButton
        onClick={toggleTheme}
        color="inherit"
        sx={{
          transition: "transform 0.3s ease-in-out",
          "&:hover": { transform: "rotate(180deg)" }
        }}
      >
        {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
      </IconButton>
    </Tooltip>
  );
}
