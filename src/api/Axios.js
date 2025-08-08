// src/api/axios.js
import axios from "axios";

// Create instance
const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    "Content-Type": "application/json"
  }
});

// Request Interceptor
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log("Request:", config.method.toUpperCase(), config.url);
    return config;
  },
  error => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  response => {
    console.log("Response Status:", response.status);
    return response.data; // only return the actual data
  },
  error => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized - redirecting to login");
      // window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
