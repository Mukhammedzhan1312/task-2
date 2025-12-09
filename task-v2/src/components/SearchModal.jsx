// src/components/SearchModal.jsx  ← новый файл!
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./SearchModal.css";

const BASE_URL = "https://e02d4e8c909bc8ec.mokky.dev";

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchTimer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${BASE_URL}/articles`);
        const allArticles = res.data;

        const filtered = allArticles.filter(article =>
          article.title.toLowerCase().includes(query.toLowerCase()) ||
          article.excerpt?.toLowerCase().includes(query.toLowerCase()) ||
          article.author?.toLowerCase().includes(query.toLowerCase()) ||
          article.content?.toLowerCase().includes(query.toLowerCase())
        );

        setResults(filtered.slice(0, 8)); // топ-8 результатов
      } catch (err) {
        console.error("Ошибка поиска:", err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(searchTimer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-modal" onClick={e => e.stopPropagation()}>
        <div className="search-header">
          <input
            ref={inputRef}
            type="text"
            placeholder="Поиск по сайту... (машины, AI, Париж...)"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="search-input"
          />
          <button onClick={onClose} className="search-close">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="search-results">
          {loading && (
            <div className="search-loading">
              <div className="spinner"></div> Поиск...
            </div>
          )}

          {!loading && query && results.length === 0 && (
            <p className="search-empty">Ничего не найдено по запросу "{query}"</p>
          )}

          {!loading && results.map(article => (
            <Link
              key={article.id}
              to={`/article/${article.slug}`}
              className="search-result-item"
              onClick={onClose}
            >
              <img src={article.image} alt={article.title} />
              <div>
                <h4>{article.title}</h4>
                <p className="search-meta">
                  {article.author} • {article.date} • {article.categoryId === 2 ? "Cars" : 
                    article.categoryId === 1 ? "Technology" : 
                    article.categoryId === 3 ? "Food" : "Travel"}
                </p>
                <p className="search-excerpt">{article.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="search-footer">
          <small>Нажмите Esc или клик вне окна, чтобы закрыть</small>
        </div>
      </div>
    </div>
  );
}