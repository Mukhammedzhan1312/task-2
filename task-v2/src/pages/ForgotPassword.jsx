// src/pages/ForgotPassword.jsx
import { Link } from 'react-router-dom'
import './ForgotPassword.css'

export default function ForgotPassword() {
  return (
    <div className="forgot-wrapper">

      <div className="forgot-header">
        <div className="logo">
          <Link to="/">Universal</Link>
        </div>
        <h1>Забыли пароль?</h1>
        <p>Введите email — мы отправим ссылку для сброса пароля.</p>
      </div>

      <div className="forgot-card">
        <form className="forgot-form" onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              required
            />
            <span className="input-line"></span>
          </div>

          <button type="submit" className="forgot-btn">
            <span>Отправить ссылку</span>
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>

        <p className="back-link">
          <Link to="/login">
            Вернуться ко входу
          </Link>
        </p>
      </div>
    </div>
  )
}