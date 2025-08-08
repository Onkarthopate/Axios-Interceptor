// src/App.js
import React, { useEffect } from "react";
import { getPosts, createPost } from "./service/postService";

function App() {
  useEffect(() => {
    // GET JSON data
    getPosts()
      .then(data => console.log("Posts:", data))
      .catch(err => console.error(err));

    // POST JSON data
    createPost({ title: "Hello Axios", body: "This is a test", userId: 1 })
      .then(data => console.log("Post Created:", data))
      .catch(err => console.error(err));
  }, []);

  return <h1>Axios + Interceptors Example</h1>;
}

export default App;
