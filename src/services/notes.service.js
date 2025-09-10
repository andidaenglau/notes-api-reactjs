import api from "./api";

export function getNotesHome() {
  return api.get("/api/notes/home");
}

export function getNotes() {
  return api.get("/api/notes");
}
export function getNote(id) {
  return api.get(`/api/notes/${id}`);
}
export function createNote(data) {
  return api.post("/api/notes", data);
}
export function updateNote(id, data) {
  return api.put(`/api/notes/${id}`, data);
}
export function deleteNote(id) {
  return api.delete(`/api/notes/${id}`);
}
