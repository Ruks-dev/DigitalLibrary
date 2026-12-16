import { api } from "./api";

export const booksService = {
  getBooks: (token) =>
    api.get("/books", token),

  addBook: (bookData, token) =>
    api.post("/books", bookData, token),

  updateProgress: (id, progress, token) =>
    api.patch(`/books/${id}`, { progress }, token),

  deleteBook: (id, token) =>
    api.delete(`/books/${id}`, token)
};