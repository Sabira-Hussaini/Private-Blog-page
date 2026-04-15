let posts = [
  {
    id: 1,
    title: "React Basics Guide",
    description: "Learn React step by step",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    created_at: new Date(),
  },
  {
    id: 2,
    title: "JavaScript Tips",
    description: "Improve JS skills",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    created_at: new Date(),
  },
  {
    id: 3,
    title: "Frontend Design",
    description: "UI principles",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    created_at: new Date(),
  },
];
// GET ALL POSTS
export const getPosts = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(posts);
    }, 500); // fake loading delay
  });
};

// DELETE POST
export const deletePost = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      posts = posts.filter((post) => post.id !== id);
      resolve(true);
    }, 300);
  });
};

// CREATE POST (optional for future)
export const createPost = async (newPost) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const post = {
        id: Date.now(),
        ...newPost,
        created_at: new Date(),
      };

      posts.unshift(post);
      resolve(post);
    }, 300);
  });
};