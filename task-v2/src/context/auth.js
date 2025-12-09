// src/context/auth.js — ВСЯ ЛОГИКА ЗДЕСЬ, ESLINT И VITE ДОВОЛЬНЫ
import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext();
const API_URL = "http://localhost:5000/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStoredAuth = async () => {
      try {
        const savedToken = localStorage.getItem("umag_token");
        const savedUser = localStorage.getItem("umag_user");

        if (savedToken && savedUser) {
          setToken(savedToken);
          setUser(JSON.parse(savedUser));
        }
      } catch (err) {
        console.error("Ошибка загрузки авторизации:", err);
      } finally {
        setLoading(false);
      }
    };

    loadStoredAuth();
  }, []);

  const loginSuccess = useCallback((userData, newToken) => {
    setToken(newToken);
    setUser(userData);
    localStorage.setItem("umag_token", newToken);
    localStorage.setItem("umag_user", JSON.stringify(userData));
  }, []);

  const register = async (name, email, password) => {
    try {
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (data.success) {
        loginSuccess(data.user, data.token);
        return { success: true };
      }
      return { success: false, message: data.message || "Ошибка регистрации" };
    } catch {
      return { success: false, message: "Нет связи с сервером" };
    }
  };

  const login = async (email, password) => {
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success) {
        loginSuccess(data.user, data.token);
        return { success: true };
      }
      return { success: false, message: data.message || "Неверный логин или пароль" };
    } catch {
      return { success: false, message: "Нет связи с сервером" };
    }
  };

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("umag_token");
    localStorage.removeItem("umag_user");
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      login,
      register,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};