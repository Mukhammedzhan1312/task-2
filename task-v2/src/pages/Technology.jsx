// src/pages/Technology.jsx — ФИНАЛЬНАЯ ВЕРСИЯ 2025 — РАБОТАЕТ С ТВОИМ БЭКЕНДОМ!
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Technology.css";

const BASE_URL = "http://localhost:5000/api";

export default function Technology() {
  const [category, setCategory] = useState({ name: "Technology" });
  const [featuredBig, setFeaturedBig] = useState(null);
  const [featuredSmall, setFeaturedSmall] = useState([]);
  const [popular, setPopular] = useState([]);
  const [bloom, setBloom] = useState(null);
  const [comments, setComments] = useState([]);

  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Получаем все статьи + populate
        const articlesRes = await axios.get(`${BASE_URL}/articles`);
        const allArticles = articlesRes.data;

        // Фильтруем только Technology (categoryId = 1)
        const techArticles = allArticles.filter(a => a.categoryId?._id === "1" || a.categoryId?.name === "Technology");

        if (techArticles.length === 0) {
          setLoading(false);
          return;
        }

        // Категория (берём из первой статьи)
        setCategory(techArticles[0].categoryId || { name: "Technology", slug: "technology" });

        // Главная большая статья
        setFeaturedBig(techArticles.find(a => a.isBig) || techArticles[0]);

        // Маленькие карточки
        setFeaturedSmall(techArticles.filter(a => !a.isBig).slice(0, 4));

        // Популярное
        setPopular(techArticles.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5));

        // BLOOM — пока заглушка, потом можно сделать коллекцию
        setBloom({
          title: "Tech Revolution",
          subtitle: "How AI Changed the World Forever",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2400",
          slug: "tech-revolution-2025"
        });

        // Комментарии — если есть articleSlug, иначе пусто
        try {
          const commRes = await axios.get(`${BASE_URL}/comments?categoryId=1`);
          setComments(commRes.data || []);
        } catch {
          setComments([]);
        }

      } catch (err) {
        console.error("Ошибка загрузки Technology:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    setSending(true);

    const newComment = {
      name: name.trim(),
      text: text.trim(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=00d4ff&color=fff&bold=true`,
      timeAgo: "Только что",
      categoryId: "1" // ← для Technology
    };

    try {
      const res = await axios.post(`${BASE_URL}/comments`, newComment);
      setComments(prev => [res.data, ...prev]);
      setName("");
      setText("");
    } catch (err) {
      console.error("Ошибка отправки комментария:", err);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="loader-full">
        <div className="loader-text">
          Загрузка технологий будущего...
        </div>
      </div>
    );
  }

  return (
    <>
      {/* HERO КАТЕГОРИИ */}
      <section className="category-hero">
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1495467033336-2c4e4318fabb?q=80&w=2400&fit=crop"
            alt="Technology"
            className="hero-image"
          />
        </div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <span className="category-tag">{category.name}</span>
            <h1 className="hero-title">
              Будущее<br />уже здесь
            </h1>
            <p className="hero-lead">
              Самые свежие новости, обзоры и тренды в мире технологий.
            </p>
          </div>
        </div>
      </section>

      <div className="page-wrapper">
        {/* FEATURED STORIES */}
        <section className="featured-stories">
          <div className="container">
            <div className="featured-grid">
              <div className="featured-left">
                {featuredBig && (
                  <article className="featured-big">
                    <Link to={`/article/${featuredBig.slug}`}>
                      <img src={featuredBig.image} alt={featuredBig.title} />
                      <div className="featured-content">
                        <span className="featured-tag">Главное</span>
                        <h2>{featuredBig.title}</h2>
                        <p>{featuredBig.excerpt}</p>
                        <div className="featured-author">
                          <img src={featuredBig.author?.avatar || featuredBig.authorAvatar} alt="" />
                          <div>
                            <strong>{featuredBig.author?.name || featuredBig.author}</strong>
                            <p>{featuredBig.date}</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </article>
                )}

                <div className="featured-small-grid">
                  {featuredSmall.map(item => (
                    <article key={item._id || item.slug} className="featured-small">
                      <Link to={`/article/${item.slug}`}>
                        <img src={item.image} alt={item.title} />
                        <div>
                          <h3>{item.title}</h3>
                          <p className="date">{item.date}</p>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </div>

              <div className="featured-right">
                <div className="popular-sidebar">
                  <h3 className="sidebar-title"><span>Popular in Tech</span></h3>
                  {popular.map(item => (
                    <article key={item._id || item.slug} className="popular-item">
                      <Link to={`/article/${item.slug}`}>
                        <img src={item.image} alt={item.title} />
                        <div>
                          <span className="popular-tag">Trend</span>
                          <h4>{item.title}</h4>
                          <div className="author-mini">
                            <strong>By {item.author?.name || item.author}</strong> · {item.views?.toLocaleString() || "1k"} views
                          </div>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>

                <div className="columns-sidebar">
                  <h3 className="sidebar-title">Tech Columns</h3>
                  <article className="column-item">
                    <p className="quote">
                      "Innovation distinguishes between a leader and a follower."
                    </p>
                    <div className="author">
                      <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="Steve Jobs" />
                      <div>
                        <strong>Steve Jobs</strong>
                        <span>Apple Founder</span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOOM */}
        {bloom && (
          <section className="bloom-promo">
            <div className="container">
              <div className="bloom-bg">
                <img src={bloom.image} alt={bloom.title} className="parallax-img" />
              </div>
              <div className="bloom-overlay"></div>
              <div className="bloom-content">
                <h2 className="bloom-title">
                  {bloom.title}<br />
                  <span className="bloom-subtitle">{bloom.subtitle}</span>
                </h2>
                <Link to={`/article/${bloom.slug}`} className="bloom-btn">
                  <span>Read Now</span>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* КОММЕНТАРИИ */}
        <section className="comments-section">
          <div className="container">
            <h3>Комментарии ({comments.length})</h3>
            <div className="comments-list">
              {comments.length === 0 ? (
                <p className="no-comments">Пока нет комментариев. Будьте первым!</p>
              ) : (
                comments.map(c => (
                  <div key={c._id || Math.random()} className="comment">
                    <img src={c.avatar} alt={c.name} className="comment-avatar" />
                    <div>
                      <strong>{c.name}</strong>
                      <span className="comment-time">{c.timeAgo}</span>
                      <p>{c.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form className="comment-form" onSubmit={handleCommentSubmit}>
              <input
                type="text"
                placeholder="Ваше имя"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
              <textarea
                placeholder="Поделитесь мыслями..."
                rows="4"
                value={text}
                onChange={e => setText(e.target.value)}
                required
              />
              <button type="submit" disabled={sending}>
                {sending ? "Отправка..." : "Отправить"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
}