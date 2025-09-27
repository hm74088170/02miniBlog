import { useState } from "react";
import BlogContext from "./BlogContext";


export const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);

  const addPost = (title, content) => {
    setPosts([...posts, { id: Date.now(), title, content }]);
  };

  const updatePost = (id, updatedPost) => {
    setPosts(posts.map((post) => (post.id === id ? updatedPost : post)));
  };

  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    <BlogContext.Provider value={{ posts, addPost, updatePost, deletePost }}>
      {children}
    </BlogContext.Provider>
  );
};