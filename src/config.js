export const config = {
  apiUrl: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  apiTimeout: Number(import.meta.env.VITE_API_TIMEOUT || 10000),
};
