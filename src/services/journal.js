import { api } from "./api";

export const journalService = {
  getEntries: (token) => api.get("/journal", token),
  createEntry: (data, token) => api.post("/journal", data, token)
};
