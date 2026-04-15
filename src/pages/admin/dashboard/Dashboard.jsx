import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import { getPosts, deletePost } from "../../../services/postService";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await getPosts();
      setPosts(data || []);
    } catch (error) {
      console.error("Error fetching posts:", error);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {
      await deletePost(id);
      fetchPosts();
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  return (
    <Box sx={{ maxWidth: "1200px", mx: "auto", p: 2 }}>
      {/* TITLE */}
      <Typography variant="h4" fontWeight="bold" mb={3}>
        CMS Dashboard
      </Typography>

      {/* STATS */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              textAlign: "center",
              boxShadow: 3,
            }}
          >
            <Typography variant="subtitle2" color="text.secondary">
              Total Posts
            </Typography>
            <Typography variant="h3" fontWeight="bold">
              {posts.length}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* TABLE */}
      <Paper sx={{ p: 2, borderRadius: 3 }}>
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography variant="h6">Manage Posts</Typography>

          <Button variant="contained" sx={{ borderRadius: 2 }}>
            + New Post
          </Button>
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "rgba(0,0,0,0.05)" }}>
                <TableCell><b>Title</b></TableCell>
                <TableCell><b>Date</b></TableCell>
                <TableCell align="right"><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    Loading posts...
                  </TableCell>
                </TableRow>
              ) : posts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    No posts available
                  </TableCell>
                </TableRow>
              ) : (
                posts.map((post) => (
                  <TableRow
                    key={post.id}
                    hover
                    sx={{ cursor: "pointer" }}
                  >
                    <TableCell>{post.title}</TableCell>

                    <TableCell>
                      {post.created_at
                        ? new Date(post.created_at).toDateString()
                        : "No date"}
                    </TableCell>

                    <TableCell align="right">
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(post.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}