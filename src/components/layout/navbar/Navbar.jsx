// src/components/ResponsiveNavbar.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Menu,
  MenuItem,
  Switch,
  Tooltip,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import ShareIcon from "@mui/icons-material/Share";

export default function ResponsiveNavbar({ darkMode, setDarkMode }) {
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [userAnchor, setUserAnchor] = useState(null);

  const theme = useTheme();
  const navigate = useNavigate();

  // Menu handlers
  const handleMenuOpen = (event) => setMenuAnchor(event.currentTarget);
  const handleMenuClose = () => setMenuAnchor(null);

  const handleUserOpen = (event) => setUserAnchor(event.currentTarget);
  const handleUserClose = () => setUserAnchor(null);

  // Dark mode toggle
  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Share function
  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "Check out Sabira's Blog",
          url: window.location.href,
        })
        .catch(console.error);
    } else {
      alert("Share is not supported on this browser");
    }
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: theme.palette.primary.main }}>
      <Toolbar>
        {/* Logo */}
        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            cursor: "pointer",
            alignItems: "center",
            gap: 1,
          }}
          onClick={() => navigate("/")}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/128/3685/3685253.png"
            alt="logo"
            width={30}
          />
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Sabira
          </Typography>
        </Box>

        {/* Desktop Menu */}
        <Box
          sx={{ display: { xs: "none", md: "flex" }, gap: 2, alignItems: "center" }}
        >
          <Button color="inherit" onClick={() => navigate("/")}>Home</Button>
          <Button color="inherit" onClick={() => navigate("/posts")}>Posts</Button>
          <Button color="inherit" onClick={() => navigate("/about")}>About</Button>
          <Button color="inherit" onClick={() => navigate("/contact")}>Contact</Button>

          <Tooltip title="Share this blog">
            <IconButton color="inherit" onClick={handleShare}>
              <ShareIcon />
            </IconButton>
          </Tooltip>

          <Switch checked={darkMode} onChange={toggleDarkMode} color="default" />

          <IconButton color="inherit" onClick={handleUserOpen}>
            <AccountCircle />
          </IconButton>
          <Menu
            anchorEl={userAnchor}
            open={Boolean(userAnchor)}
            onClose={handleUserClose}
          >
            <MenuItem
              onClick={() => {
                handleUserClose();
                navigate("/profile");
              }}
            >
              Profile
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleUserClose();
                navigate("/dashboard");
              }}
            >
              Dashboard
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleUserClose();
                alert("Logged out!"); // Replace with your logout function
              }}
            >
              Logout
            </MenuItem>
          </Menu>
        </Box>

        {/* Mobile Hamburger */}
        <Box sx={{ display: { xs: "flex", md: "none" } }}>
          <IconButton color="inherit" onClick={handleMenuOpen}>
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={handleMenuClose}
          >
            <MenuItem
              onClick={() => {
                handleMenuClose();
                navigate("/");
              }}
            >
              Home
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleMenuClose();
                navigate("/posts");
              }}
            >
              Posts
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleMenuClose();
                navigate("/about");
              }}
            >
              About
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleMenuClose();
                navigate("/contact");
              }}
            >
              Contact
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleShare();
                handleMenuClose();
              }}
            >
              <ShareIcon sx={{ mr: 1 }} /> Share
            </MenuItem>
            <MenuItem>
              Dark Mode <Switch checked={darkMode} onChange={toggleDarkMode} />
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleMenuClose();
                navigate("/profile");
              }}
            >
              <AccountCircle sx={{ mr: 1 }} /> Profile
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}