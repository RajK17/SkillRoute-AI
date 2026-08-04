import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

export function authHeaders(token) {
  return token ? { headers: { token } } : {};
}

export default api;
