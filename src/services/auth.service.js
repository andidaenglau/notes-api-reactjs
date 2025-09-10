import api from "./api";

export async function register(data) {
  return api.post("/api/auth/register", data);
}

export async function login(data) {
  const res = await api.post("/api/auth/login", data);
  const token = res.data.access_token || res.data.token;
  if (token) localStorage.setItem("token", token);
  return res;
}

export async function logout() {
  await api.post("/api/auth/logout").catch(() => {});
  localStorage.removeItem("token");
}

export async function me() {
  return api.get("/api/auth/me");
}
