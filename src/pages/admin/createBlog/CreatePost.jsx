import React, { useState } from "react";
import { Box, TextField, Button, Paper } from "@mui/material";
import { createPost } from "../../../services/postService";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    await createPost({
      title,
      description,
    });

    setTitle("");
    setDescription("");
    alert("Post Created!");
  };

  return (
    <Box maxWidth={600} mx="auto">
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <TextField
          fullWidth
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Description"
          multiline
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Button variant="contained" fullWidth onClick={handleSubmit}>
          Create Post
        </Button>
      </Paper>
    </Box>
  );
}