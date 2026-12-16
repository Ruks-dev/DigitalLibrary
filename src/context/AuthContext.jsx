import React, { createContext, useContext, useEffect, useState } from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const result = await api.get("/api/auth/me", token);
        setUser(result.user);
      } catch {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkSession();
  }, [token]);

  async function signup(name, email, password) {
    const result = await api.post("/api/auth/signup", {
      name,
      email,
      password
    });

    localStorage.setItem("token", result.token);
    setToken(result.token);
    setUser(result.user);
    return result.user;
  }

  async function login(email, password) {
    const result = await api.post("/api/auth/login", {
      email,
      password
    });

    localStorage.setItem("token", result.token);
    setToken(result.token);
    setUser(result.user);
    return result.user;
  }

  async function logout() {
    try {
      if (token) await api.post("/api/auth/logout", {}, token);
    } finally {
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{ user, token, loading, signup, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}