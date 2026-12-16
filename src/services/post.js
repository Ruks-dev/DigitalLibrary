import { api } from "./api";

export const postsService = {
  getPosts: (token) => api.get("/posts", token),
  createPost: (data, token) => api.post("/posts", data, token),
  toggleLike: (id, token) => api.post(`/posts/${id}/like`, {}, token)
};