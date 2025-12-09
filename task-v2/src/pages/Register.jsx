// src/pages/Register.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  User,
  Mail,
  Lock,
  Check,
  Sparkles,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import "./Register.css";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.terms) {
      setError("Необходимо принять условия использования");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }
    if (formData.password.length < 6) {
      setError("Пароль должен быть не менее 6 символов");
      return;
    }

    setLoading(true);
    const result = await register(formData.name, formData.email, formData.password);

    if (result.success) {
      navigate("/");
    } else {
      setError(result.message || "Ошибка при создании аккаунта");
    }
    setLoading(false);
  };

  return (
    <div className="register-page">
      {/* Фоновые эффекты */}
      <div className="gradient-bg" />
      <div className="gradient-blob" />

      <div className="register-content">
        {/* Левая часть — брендинг */}
        <div className="register-branding">
          <Link to="/" className="logo-gradient">Universal</Link>
          
          <h1 className="hero-title">
            Присоединяйтесь<br />к лучшим
          </h1>
          
          <p className="hero-subtitle">
            Получите доступ к премиум-контенту,<br />
            сохраняйте статьи и наслаждайтесь идеальным чтением
          </p>

          <div className="benefits">
            <div className="benefit">
              <Sparkles size={24} />
              <span>Без рекламы и отвлечений</span>
            </div>
            <div className="benefit">
              <div className="benefit-icon"><Check size={20} /></div>
              <span>Неограниченное сохранение статей</span>
            </div>
            <div className="benefit">
              <div className="benefit-icon"><User size={20} /></div>
              <span>Персональные рекомендации</span>
            </div>
          </div>
        </div>

        {/* Правая часть — форма */}
        <div className="register-form-container">
          <div className="register-card">
            <div className="form-header">
              <h2>Создать аккаунт</h2>
              <p>Это займёт меньше минуты</p>
            </div>

            {error && <div className="error-alert">{error}</div>}

            <form onSubmit={handleSubmit} className="register-form">
              <div className="input-wrapper">
                <User className="input-icon" size={20} />
                <input
                  type="text"
                  placeholder="Ваше имя"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="input-wrapper">
                <Mail className="input-icon" size={20} />
                <input
                  type="email"
                  placeholder="Email адрес"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="input-wrapper">
                <Lock className="input-icon" size={20} />
                <input
                  type="password"
                  placeholder="Придумайте пароль"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>

              <div className="input-wrapper">
                <Lock className="input-icon" size={20} />
                <input
                  type="password"
                  placeholder="Повторите пароль"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                />
              </div>

              <label className="terms-checkbox">
                <input
                  type="checkbox"
                  checked={formData.terms}
                  onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
                  required
                />
                <Check className="checkmark-icon" size={16} />
                <span>
                  Я принимаю <a href="#">условия использования</a> и{" "}
                  <a href="#">политику конфиденциальности</a>
                </span>
              </label>

              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? (
                  "Создаём аккаунт..."
                ) : (
                  <>
                    Создать аккаунт <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            <div className="divider">
              <span>или зарегистрироваться через</span>
            </div>

            <div className="social-buttons">
              <button type="button" className="social-btn google">
                <svg viewBox="0 0 24 24" className="social-icon">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 6.85c1.62 0 3.08.56 4.23 1.65l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>

              <button type="button" className="social-btn apple">
                <svg viewBox="0 0 24 24" className="social-icon">
                  <path fill="currentColor" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.94-.17 1.16-1.14 3.44-1.14 3.44-.94 1.61-.17 3.24.66 4.28zM12 7.5c-.81 0-1.84-.46-2.44-1.03-.63-.61-1.16-1.51-1.16-2.38 0-.12.01-.24.06-.34.64.03 1.4.45 1.86 1.03.45.55 1.01 1.43 1.01 2.31 0 .13-.01.26-.06.36-.05.01-.1.01-.27.05z"/>
                </svg>
                Apple
              </button>
            </div>

            <p className="login-prompt">
              Уже с нами?{" "}
              <Link to="/login" className="link-bold">
                Войти в аккаунт <ChevronRight size={16} />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}