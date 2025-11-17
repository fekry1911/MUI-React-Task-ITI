import { createContext, useMemo, useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

export const ThemeContext = createContext();

export default function ThemeContextProvider({ children }) {
  const [mode, setMode] = useState("light");

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const theme = useMemo(() => {
    return createTheme({
      palette: {
        mode,

        ...(mode === "light"
          ? {
              primary: { main: "#1976d2" },
              secondary: { main: "#ff4081" },
              background: {
                default: "#f5f5f5",
                paper: "#ffffff",
              },
              text: {
                primary: "#000000ff",
                secondary: "#444444",
              },
            }
          : {
              primary: { main: "#90caf9" },
              secondary: { main: "#f48fb1" },
              background: {
                default: "#121212",
                paper: "#1e1e1e",
              },
              text: {
                primary: "#ffffffff",
                secondary: "#bbbbbb",
              },
              success: {
                main: "#90caf9",
              },
            }),
      },
    });
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
