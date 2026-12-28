import axios from "axios";

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== "false";
const API_URL = import.meta.env.VITE_API_URL?.trim();

if (!DEMO_MODE && !API_URL) {
  throw new Error("VITE_API_URL is required when demo mode is disabled.");
}

const API = axios.create({
  baseURL: DEMO_MODE ? "/api" : API_URL,
  timeout: 15000,
  withCredentials: !DEMO_MODE,
});

// Use simulated API responses in demo mode
if (DEMO_MODE) {
  const { demoAdapter } = await import("../../tests/demoAdapter.js");
  API.defaults.adapter = demoAdapter;
}

export default API;