import { createContext, useContext, useEffect, useState } from "react";
import { SESSION_EXPIRED } from "../lib/api";

const AuthContext = createContext(null);

function decodeJwtId(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.id;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("profile");
    return saved ? JSON.parse(saved) : null;
  });

  function login(newToken, newRole, profileData) {
    localStorage.setItem("token", newToken);
    localStorage.setItem("role", newRole);
    if (profileData) localStorage.setItem("profile", JSON.stringify(profileData));
    setToken(newToken);
    setRole(newRole);
    setProfile(profileData ?? null);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("profile");
    setToken(null);
    setRole(null);
    setProfile(null);
  }

  useEffect(() => {
    window.addEventListener(SESSION_EXPIRED, logout);
    return () => window.removeEventListener(SESSION_EXPIRED, logout);
  }, []);

  const userId = token ? decodeJwtId(token) : null;

  return (
    <AuthContext.Provider value={{ token, role, profile, userId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
