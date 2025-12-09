// src/pages/Author.jsx — ФИНАЛЬНАЯ ВЕРСИЯ 2025 — РАБОТАЕТ С НОВЫМ БЭКЕНДОМ!
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./Author.css";

const API_URL = "http://localhost:5000/api";

export default function Author() {
  const { authorSlug } = useParams();
  const [author, setAuthor] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAuthorData = async () => {
      try {
        const articlesRes = await axios.get(`${API_URL}/articles`);
        const allArticles = articlesRes.data;

        // Нормализуем slug из URL
        const normalizedSlug = decodeURIComponent(authorSlug)
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");

        // Находим статьи по slug автора
        const authorArticles = allArticles.filter(article => {
          if (!article.author || !article.author.name) return false;

          const authorNameSlug = article.author.name
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, "");

          return authorNameSlug === normalizedSlug;
        });

        if (authorArticles.length === 0) {
          setAuthor(null);
          setLoading(false);
          return;
        }

        // Берём первого автора из статьи
        const mainAuthor = authorArticles[0].author;

        // Собираем все категории автора
        const uniqueCategories = [...new Set(
          authorArticles
            .map(a => a.categoryId?.name)
            .filter(Boolean)
        )].join(" • ");

        setAuthor({
          name: mainAuthor.name,
          avatar: mainAuthor.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(mainAuthor.name)}&background=00d4ff&color=fff`,
          role: `Автор Universal • ${uniqueCategories || "Разное"}`,
          email: `${mainAuthor.name.toLowerCase().replace(/\s+/g, ".")}@universal.mag`,
        });

        // Сортируем статьи по дате
        setArticles(
          authorArticles.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        );

      } catch (err) {
        console.error("Ошибка загрузки автора:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAuthorData();
  }, [authorSlug]);

  if (loading) {
    return <div className="loader-full">Загрузка автора...</div>;
  }

  if (!author) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Автор не найден</h1>
        <Link to="/" className="text-blue-600 hover:underline text-lg">
          ← На главную
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="page-wrapper">

        {/* HERO АВТОРА */}
        <section className="author-hero">
          <div className="container">
            <div className="author-card">
              <img src={author.avatar} alt={author.name} className="author-avatar" />
              <div className="author-info">
                <h1>{author.name}</h1>
                <p className="author-role">{author.role}</p>

                <div className="author-socials">
                  <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                  <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                  <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                  <a href="#" aria-label="Website"><i className="fas fa-globe"></i></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* СТАТЬИ АВТОРА */}
        <section className="author-articles">
          <div className="container">
            <h2 className="section-title">
              Все статьи <span className="count">({articles.length})</span>
            </h2>

            <div className="articles-grid">
              {articles.map(article => (
                <article key={article._id} className="article-card">
                  <Link to={`/article/${article.slug}`}>
                    <img src={article.image} alt={article.title} />
                    <div className="article-content">
                      <span className="article-category">
                        {article.categoryId?.name || "Статья"}
                      </span>
                      <h3>{article.title}</h3>
                      <p className="article-meta">
                        {article.date} • {article.readTime} • {article.views || 0} просмотров
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            {articles.length > 12 && (
              <button className="load-more">Загрузить ещё</button>
            )}
          </div>
        </section>

        {/* ПОДПИСКА */}
        <section className="subscribe-premium author-subscribe">
          <div className="container">
            <div className="subscribe-card">
              <div className="subscribe-bg"></div>
              <div className="subscribe-content">
                <h2>Хотите читать {author.name.split(" ")[0]} без рекламы?</h2>
                <p className="subtitle">Присоединяйтесь к 127 000+ читателей Universal Premium</p>
                <form onSubmit={e => e.preventDefault()}>
                  <div className="input-wrapper">
                    <input type="email" placeholder="Ваш email" required />
                    <span className="input-line"></span>
                  </div>
                  <button type="submit" className="subscribe-cta">
                    <span>Попробовать за 1₽</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M13 5l6 7-6 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}