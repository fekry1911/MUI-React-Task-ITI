import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import ThemeContextProvider from "../src/context/ThemeCntext/ThemeProvider";
import DataContextProvider from "./context/DataContext/DataProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeContextProvider>
    <DataContextProvider>
      <App />
    </DataContextProvider>
  </ThemeContextProvider>
);
