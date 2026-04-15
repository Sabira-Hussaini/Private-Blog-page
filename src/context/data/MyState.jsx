import React, { useState } from "react";
import MyContext from "./MyContext";

export default function MyState({ children }) {
  // GLOBAL STATE (you can expand later)
  const [posts, setPosts] = useState([]);

  // Example: update posts globally
  const updatePosts = (data) => {
    setPosts(data);
  };

  return (
    <MyContext.Provider
      value={{
        posts,
        setPosts,
        updatePosts,
      }}
    >
      {children}
    </MyContext.Provider>
  );
}