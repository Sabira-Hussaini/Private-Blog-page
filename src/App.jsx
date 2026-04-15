import { Routes, Route } from "react-router-dom";
import { useState, useMemo } from "react";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import { getDesignTokens } from "./theme";

import MyState from "./context/data/MyState";
import Layout from "./components/layout/Layout";

// Pages
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import BlogPage from "./pages/BlogPage";
import BlogDetails from "./pages/BlogDetails"; // (recommended rename)
import AdminLogin from "./pages/admin/adminLogin/AdminLogin";
import Dashboard from "./pages/admin/dashboard/Dashboard";
import CreatePost from "./pages/admin/createBlog/CreatePost";
import NoPage from "./pages/NoPage";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = useMemo(
    () => createTheme(getDesignTokens(darkMode ? "dark" : "light")),
    [darkMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MyState>
        <Routes>
          {/* MAIN LAYOUT */}
          <Route
            path="/"
            element={<Layout darkMode={darkMode} setDarkMode={setDarkMode} />}
          >
            <Route index element={<Home />} />
            <Route path="profile" element={<Profile />} />

            {/* BLOG */}
            <Route path="blogs" element={<BlogPage />} />
            <Route path="blog/:id" element={<BlogDetails />} />

            {/* ADMIN */}
            <Route path="adminlogin" element={<AdminLogin />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="create-post" element={<CreatePost />} />

            {/* 404 */}
            <Route path="*" element={<NoPage />} />
          </Route>
        </Routes>
      </MyState>
    </ThemeProvider>
  );
}

export default App;