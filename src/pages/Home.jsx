import React, { useEffect, useState } from "react";
import {
  Grid,
  Box,
  Typography,
  Container,
  TextField,
} from "@mui/material";
import { useOutletContext } from "react-router-dom";

import BlogCard from "../components/blog/BlogCard";
import HeroSection from "../components/heroSection/HeroSection";
import { getPosts } from "../services/postService";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const { darkMode } = useOutletContext();

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getPosts();
        setPosts(data || []);
      } catch (err) {
        console.error(err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Container maxWidth="xl">
      {/* SEARCH */}
      <TextField
        fullWidth
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 4, mt:4}}
      />

      {/* HERO */}
      <HeroSection darkMode={darkMode} />

      {/* CONTENT */}
      <Box mt={5} ml={4}>
        <Typography variant="h5"  fontWeight="bold" mb={3}>
          Latest Posts
        </Typography>

        {loading ? (
          <Box textAlign="center" mt={5}>
            <Typography>Loading posts...</Typography>
          </Box>
        ) : filteredPosts.length === 0 ? (
          <Box textAlign="center" mt={5}>
            <Typography>No posts found 😕</Typography>
          </Box>
        ) : (
    <Grid container marginLeft={4} spacing={4} justifyContent="center">
  {filteredPosts.map((post) => (
    <Grid item xs={12} sm={8} md={4} key={post.id}>
      <BlogCard post={post} />
    </Grid>
  ))}
</Grid>
        )}
      </Box>
    </Container>
  );
}