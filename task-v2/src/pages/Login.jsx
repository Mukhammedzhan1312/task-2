// src/pages/Login.jsx — КРАСИВЫЙ, РАБОЧИЙ, С MONGODB 2025
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { 
  Mail, 
  Lock, 
  LogIn, 
  Sparkles,
  Bookmark,
  Palette,
  Moon,
  Users,
  ChevronRight,
  AlertCircle
} from "lucide-react";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(email, password);

    if (result.success) {
      navigate("/");
    } else {
      setError(result.message || "Неверный email или пароль");
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      {/* Фоновые эффекты */}
      <div className="gradient-bg" />
      <div className="gradient-blob" />

      <div className="login-wrapper">
        {/* Левая часть — брендинг */}
        <div className="login-branding">
          <div className="branding-content">
            <Link to="/" className="logo-gradient">Universal</Link>
            
            <h1 className="hero-title">
              Добро пожаловать<br />обратно
            </h1>
            
            <p className="hero-subtitle">
              Читайте без рекламы, сохраняйте лучшее<br />
              и наслаждайтесь идеальным чтением
            </p>

            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon sparkles"><Sparkles size={20} /></div>
                <span>Без рекламы и отвлечений</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon bookmark"><Bookmark size={20} /></div>
                <span>Сохранение статей навсегда</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon palette"><Palette size={20} /></div>
                <span>Идеальная тёмная тема</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon moon"><Moon size={20} /></div>
                <span>Автоматическая ночная тема</span>
              </div>
            </div>

            <div className="stats-counter">
              <Users size={20} />
              <span>Присоединились 127 842 читателя</span>
            </div>
          </div>
        </div>

        {/* Правая часть — форма входа */}
        <div className="login-form-side">
          <div className="form-card">
            <div className="form-header">
              <h2>Войти в аккаунт</h2>
              <p>Рады видеть вас снова</p>
            </div>

            {/* Ошибка */}
            {error && (
              <div className="error-alert">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="input-wrapper">
                <Mail className="input-icon" size={20} />
                <input
                  type="email"
                  placeholder="Email адрес"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <div className="input-wrapper">
                <Lock className="input-icon" size={20} />
                <input
                  type="password"
                  placeholder="Пароль"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-meta">
                <Link to="/forgot-password" className="link-primary">
                  Забыли пароль?
                </Link>
              </div>

              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? (
                  <>Входим...</>
                ) : (
                  <>
                    Войти <LogIn size={20} />
                  </>
                )}
              </button>
            </form>


            <p className="signup-prompt">
              Впервые здесь?{" "}
              <Link to="/register" className="link-bold">
                Создать аккаунт <ChevronRight size={16} />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}