import React from "react";
import { Grid, Box, Typography, Container } from "@mui/material";
import BlogCard from "../components/blog/BlogCard";

export default function BlogPage() {
 
const posts = [
  {
    id: 1,
    title: "React Basics Guide",
    date: "April 2026",
    description: "Learn React step by step.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    id: 2,
    title: "JavaScript Tips",
    date: "March 2026",
    description: "Improve JS skills.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    id: 3,
    title: "Frontend Design",
    date: "February 2026",
    description: "UI design principles.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
  },
];

  return (
    <Container maxWidth="lg" sx={{ display: "flex", justifyContent: "center" }}>
      {/* HERO SECTION */}
      <Box textAlign="center" my={5}>
        <Typography variant="h3" fontWeight="bold">
          My Blog
        </Typography>

        <Typography variant="subtitle1" color="text.secondary" mt={1}>
          Sharing knowledge about web development and programming
        </Typography>
      </Box>

      {/* GRID */}
      <Grid container spacing={3}>
        {posts.map((post) => (
          <Grid item xs={12} sm={6} md={4} key={post.id}>
            <BlogCard post={post} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}