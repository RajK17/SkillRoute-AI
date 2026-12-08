import axios from "axios";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({ baseURL: API_URL });

// The backend answers 401 only for a missing, invalid or expired token.
export const SESSION_EXPIRED = "session-expired";
export function notifySessionExpired() {
  window.dispatchEvent(new Event(SESSION_EXPIRED));
}

api.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401) notifySessionExpired();
  return Promise.reject(error);
});

export function authHeaders(token) {
  return token ? { headers: { token } } : {};
}

export function errorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

export default api;
