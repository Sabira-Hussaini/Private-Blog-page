// src/pages/Profile.jsx
import React from "react";
import { Box, Typography, Avatar, Button, Grid, Paper } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

export default function Profile() {
  const user = {
    name: "Sabira Hussaini",
    email: "sabirahussaini099@gmail.com",
    avatar: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    bio: "Aspiring web developer and content creator.",
  };

  return (
    <Box sx={{ p: 4 }}>
      {/* Profile Header */}
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item>
            <Avatar
              src={user.avatar}
              alt={user.name}
              sx={{ width: 100, height: 100 }}
            />
          </Grid>
          <Grid item>
            <Typography variant="h5" fontWeight="bold">
              {user.name}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {user.email}
            </Typography>
            <Typography variant="body2" mt={1}>
              {user.bio}
            </Typography>
          </Grid>
          <Grid item xs>
            <Button
              variant="contained"
              startIcon={<EditIcon />}
              sx={{ float: "right" }}
            >
              Edit Profile
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* User Actions */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6">Posts</Typography>
            <Typography variant="h4" fontWeight="bold">
              12
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6">Followers</Typography>
            <Typography variant="h4" fontWeight="bold">
              256
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="h6">Following</Typography>
            <Typography variant="h4" fontWeight="bold">
              180
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}