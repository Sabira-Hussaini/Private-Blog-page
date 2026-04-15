import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function BlogCard({ post }) {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: "100%",
        marginLeft: "20%",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Card
        sx={{
          width: 320,          // 🔥 FIXED WIDTH (critical)
          maxWidth: "90vw",
          borderRadius: 4,
          boxShadow: 3,
          transition: "0.3s",
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: 8,
          },
        }}
      >
        <CardMedia
          component="img"
          height="160"
          image={
            post?.image ||
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          }
          alt={post?.title}
        />

        <CardContent>
          <Typography variant="h6" fontWeight="bold" noWrap>
            {post.title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 1,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {post.description}
          </Typography>

          <Box sx={{ mt: 2 }}>
            <Button
              variant="contained"
              size="small"
              onClick={() => navigate(`/blog/${post.id}`)}
            >
              Read More
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}