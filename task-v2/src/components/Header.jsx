// src/components/Header.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SearchModal from "./SearchModal";
import "./Header.css";

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <header className="header">
      <div className="container">
        <div className="nav">
          <div className="top-bar">
            <Link to="/" className="logo">
              Universal
            </Link>

            <nav className="nav-desktop">
              <Link to="/">Home</Link>
              <Link to="/technology">Technology</Link>
              <Link to="/design">Design</Link>
              <Link to="/culture">Culture</Link>
            </nav>

            <div className="top-bar-right">
              <button
                onClick={() => setSearchOpen(true)}
                className="search-btn"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="11"
                    cy="11"
                    r="8"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="m21 21-4.35-4.35"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {user ? (
                <div className="user-menu logged-in">
                  <div className="user-menu">
                    <button className="user-avatar-btn" aria-label="Профиль">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="user-avatar"
                      />
                      <i className="fas fa-chevron-down"></i>
                    </button>

                    <div className="user-dropdown">
                      <div className="dropdown-header">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="user-avatar"
                        />
                        <div>
                          <strong>{user.name.split(" ")[0]}</strong>
                          <p>Premium до 18 мар 2026</p>
                        </div>
                      </div>
                      <div className="dropdown-links">
                        <a href="/profile">
                          <i className="fas fa-user"></i> Личный кабинет
                        </a>
                        <a href="/profile#saved">
                          <i className="fas fa-bookmark"></i> Сохранённое
                        </a>
                        {user && (
                          <Link to="/create-article" className="fas fa-crown">
                            <i className="fas fa-crown"></i>Новая статья
                          </Link>
                        )}
                        <a href="/settings">
                          <i className="fas fa-cog"></i> Настройки
                        </a>
                        <hr />
                        <a onClick={logout} className="logout">
                          <i className="fas fa-sign-out-alt"></i> Выйти
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="login-btn">
                  Войти
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
