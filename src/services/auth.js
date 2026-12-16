import { api } from "./api";

export const authService = {
  signup: (userData) =>
    api.post("/auth/signup", userData),

  login: (credentials) =>
    api.post("/auth/login", credentials),

  getCurrentUser: (token) =>
    api.get("/auth/me", token),

  logout: (token) =>
    api.post("/auth/logout", {}, token)
};