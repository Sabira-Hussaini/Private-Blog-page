import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Container, Typography, Button } from "@mui/material";
import { getPosts } from "../services/postService";

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

 const [posts, setPosts] = React.useState([]);

React.useEffect(() => {
  getPosts().then((data) => {
    setPosts(data || []);
  });
}, []);

const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <Box textAlign="center" mt={5}>
        <Typography>Post not found</Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="md">
      <Button onClick={() => navigate(-1)} sx={{ mb: 3 }}>
        ← Back
      </Button>

      <img
        src={
          post.image ||
          "https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
        }
        alt={post.title}
        style={{ width: "100%", borderRadius: "12px" }}
      />

      <Typography variant="h4" fontWeight="bold" mt={3}>
        {post.title}
      </Typography>

      <Typography color="text.secondary" mt={1}>
        {post.created_at?.toString?.() || "No date"}
      </Typography>

      <Typography mt={3}>{post.description}</Typography>
    </Container>
  );
}