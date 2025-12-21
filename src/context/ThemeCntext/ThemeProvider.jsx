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
              // Premium Light Mode
              primary: {
                main: "#2563eb", // Modern vibrant blue
                light: "#60a5fa",
                dark: "#1e40af",
                contrastText: "#ffffff",
              },
              secondary: {
                main: "#f50057", // Sharp pink accent
              },
              background: {
                default: "#f8fafc", // Cool light gray
                paper: "#ffffff",
              },
              text: {
                primary: "#1e293b", // Slate 800
                secondary: "#64748b", // Slate 500
              },
            }
          : {
              // Premium Dark Mode
              primary: {
                main: "#3b82f6",
                light: "#60a5fa",
                dark: "#2563eb",
                contrastText: "#ffffff",
              },
              secondary: {
                main: "#f48fb1",
              },
              background: {
                default: "#0f172a", // Slate 900
                paper: "#1e293b", // Slate 800
              },
              text: {
                primary: "#f1f5f9", // Slate 100
                secondary: "#94a3b8", // Slate 400
              },
            }),
      },
      typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: { fontWeight: 700 },
        h2: { fontWeight: 700 },
        h3: { fontWeight: 600 },
        h4: { fontWeight: 600 },
        h5: { fontWeight: 600 },
        h6: { fontWeight: 600 },
        button: { textTransform: "none", fontWeight: 600 },
      },
      shape: {
        borderRadius: 12,
      },
      components: {
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: "8px",
              padding: "8px 24px",
              boxShadow: "none",
              "&:hover": {
                boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              },
            },
            containedSizeLarge: {
                padding: "12px 28px",
            }
          },
        },
        MuiPaper: {
          styleOverrides: {
            root: {
              backgroundImage: "none", // Remove default gradient overlay in dark mode
            },
            rounded: {
                borderRadius: "16px",
            }
          },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                    }
                }
            }
        },
        MuiAccordion: {
            styleOverrides: {
                root: {
                    borderRadius: "12px",
                    "&:before": {
                        display: "none",
                    },
                    "&.Mui-expanded": {
                        margin: "16px 0",
                    }
                }
            }
        }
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
