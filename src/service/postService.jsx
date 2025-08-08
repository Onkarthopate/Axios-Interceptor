// src/services/postService.js
import api from "../api/Axios";

// Fetch all posts
export const getPosts = () => {
  return api.get("/posts");
};

// Create a new post
export const createPost = (postData) => {
  return api.post("/posts", postData);
};
