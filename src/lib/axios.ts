import axios from "axios";

const isDevelopment = import.meta.env.DEV;

export const api = axios.create({
  baseURL: isDevelopment ? '' : import.meta.env.VITE_API_URL || 'http://localhost:3333',
  withCredentials: true // Enable sending cookies
});