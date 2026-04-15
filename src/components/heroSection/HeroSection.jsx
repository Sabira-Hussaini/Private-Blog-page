import { Box, Typography, Button, useTheme } from "@mui/material";

export default function Hero() {
  const theme = useTheme(); // <- THIS WAS MISSING

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
        textAlign: "center",
        py: 10,
      }}
    >
      <Typography variant="h2" gutterBottom>
        Welcome to My Blog
      </Typography>
      <Button variant="contained" color="primary">
        Get Started
      </Button>
    </Box>
  );
}