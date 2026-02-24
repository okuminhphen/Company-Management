import axios from "axios";
import { API_URL } from "@/config/constants";

const API = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  withCredentials: true,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
