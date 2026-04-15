import React, { useState, useMemo } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import { getDesignTokens } from "./theme";
import { BrowserRouter } from "react-router-dom"; // <-- import this

function Main() {
  const [darkMode, setDarkMode] = useState(false);
  const theme = useMemo(
    () => createTheme(getDesignTokens(darkMode ? "dark" : "light")),
    [darkMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter> {/* <-- Wrap App with BrowserRouter */}
        <App darkMode={darkMode} setDarkMode={setDarkMode} />
      </BrowserRouter>
    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Main />);