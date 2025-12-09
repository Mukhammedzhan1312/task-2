
// src/context/AuthContext.jsx — ФИНАЛЬНАЯ ВЕРСИЯ 2025 — ВСЁ РАБОТАЕТ!
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();
const API_URL = "http://localhost:5000/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem("umag_token");
    const savedUser = localStorage.getItem("umag_user");

    if (savedToken && savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setToken(savedToken);
        axios.defaults.headers.common["Authorization"] = `Bearer ${savedToken}`;
      } catch (err) {
        console.error("Ошибка восстановления сессии:", err);
        localStorage.removeItem("umag_token");
        localStorage.removeItem("umag_user");
      }
    }
    setLoading(false);
  }, []);

  const loginSuccess = (userData, newToken) => {
    const normalizedUser = {
      id: userData.id || userData._id?.toString(),
      _id: userData._id || userData.id,
      name: userData.name,
      email: userData.email,
      avatar: userData.avatar,
      role: userData.role || "reader",
    };

    setUser(normalizedUser);
    setToken(newToken);

    localStorage.setItem("umag_token", newToken);
    localStorage.setItem("umag_user", JSON.stringify(normalizedUser));

    axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
  };


  const register = async (name, email, password) => {
    try {
      const res = await axios.post(`${API_URL}/register`, { name, email, password });
      const { success, token: newToken, user: userData, message } = res.data;

      if (success) {
        loginSuccess(userData, newToken);
        return { success: true };
      }
      return { success: false, message };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Ошибка регистрации" };
    }
  };


  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      const { success, token: newToken, user: userData, message } = res.data;

      if (success) {
        loginSuccess(userData, newToken);
        return { success: true };
      }
      return { success: false, message };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Неверный логин или пароль" };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("umag_token");
    localStorage.removeItem("umag_user");
    delete axios.defaults.headers.common["Authorization"];
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      login,
      register,
      logout,
      isAuthenticated: !!user && !!token
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};