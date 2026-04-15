// components/footer/Footer.jsx
import { Box, Typography, IconButton } from "@mui/material";
import { Facebook, Twitter, Instagram, LinkedIn } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "#3f3f7f",
        color: "white",
        px: 3,
        py: 2,
        mt: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap", // responsive
      }}
    >
      {/* LEFT: Logo + Name */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <img
          src="https://cdn-icons-png.flaticon.com/128/3685/3685253.png"
          alt="logo"
          width={30}
        />
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Sabira
        </Typography>
      </Box>

      {/* CENTER: Text */}
      <Typography variant="body2" sx={{ textAlign: "center", flex: 1 }}>
        © 2023 Devknus — @devknus
      </Typography>

      {/* RIGHT: Social Icons */}
      <Box>
        <IconButton color="inherit">
          <Facebook />
        </IconButton>
        <IconButton color="inherit">
          <Twitter />
        </IconButton>
        <IconButton color="inherit">
          <Instagram />
        </IconButton>
        <IconButton color="inherit">
          <LinkedIn />
        </IconButton>
      </Box>
    </Box>
  );
}