// src/pages/Profile.jsx — ФИНАЛЬНАЯ ВЕРСИЯ 2025 — С РЕДАКТИРОВАНИЕМ И УДАЛЕНИЕМ!
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import "./Profile.css";

const BASE_URL = "http://localhost:5000/api";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("articles");
  const [userArticles, setUserArticles] = useState([]);
  const [savedArticles, setSavedArticles] = useState([]);
  const [readingHistory, setReadingHistory] = useState([]);
  const [userComments, setUserComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const tabs = [
    { id: "articles", label: "Ваши статьи" },
    { id: "saved", label: "Сохранённые" },
    { id: "history", label: "История чтения" },
    { id: "comments", label: "Комментарии" },
    { id: "subscription", label: "Подписка" },
    { id: "settings", label: "Настройки" },
  ];

  useEffect(() => {
    if (!user) {
      navigate("/profile");
      return;
    }

    const fetchProfileData = async () => {
      try {
        setLoading(true);

        const articlesRes = await axios.get(`${BASE_URL}/articles`);
        const allArticles = articlesRes.data;

        // ВАШИ СТАТЬИ
        const myArticles = allArticles.filter(
          a => a.author?._id === user.id || a.author === user.id
        );
        setUserArticles(myArticles);

        setSavedArticles(allArticles.slice(0, 6));
        setReadingHistory(allArticles.slice(5, 12));

        try {
          const commentsRes = await axios.get(`${BASE_URL}/comments`);
          const myComments = commentsRes.data
            .filter(c => c.name?.toLowerCase() === user.name?.toLowerCase())
            .slice(0, 10);
          setUserComments(myComments);
        } catch {
          setUserComments([]);
        }

      } catch (err) {
        console.error("Ошибка загрузки профиля:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [user, navigate]);

  // УДАЛЕНИЕ СТАТЬИ
  const handleDelete = async (slug) => {
    if (!confirm("Удалить статью навсегда?")) return;

    try {
      const token = localStorage.getItem("umag_token");
      await axios.delete(`${BASE_URL}/articles/${slug}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUserArticles(prev => prev.filter(a => a.slug !== slug));
      alert("Статья удалена");
    } catch (err) {
      alert("Ошибка: " + (err.response?.data?.message || "Не удалось удалить"));
    }
  };

  // УДАЛЕНИЕ ИЗ СОХРАНЁННЫХ (для вкладки "Сохранённые")
  const handleRemoveSaved = (slug) => {
    setSavedArticles(prev => prev.filter(a => a.slug !== slug));
  };

  if (!user) return null;
  if (loading) return <div className="loader-full">Загрузка профиля...</div>;

  return (
    <>
      <div className="profile-wrapper">
        <section className="profile-hero">
          <div className="container">
            <div className="profile-header">
              <img src={user.avatar} alt={user.name} className="profile-avatar" />
              <div className="profile-info">
                <h1>{user.name}</h1>
                <p className="profile-email">{user.email}</p>

                <div className="profile-stats">
                  <div><strong>{userArticles.length}</strong> опубликовано</div>
                  <div><strong>{savedArticles.length}</strong> сохранено</div>
                  <div><strong>{userComments.length}</strong> комментариев</div>
                </div>

                <div className="profile-actions">
                  <Link to="/create-article" className="btn-create">
                    Написать статью
                  </Link>
                  <button className="btn-logout" onClick={logout}>
                    Выйти
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="profile-content">
          <div className="container">
            <div className="tabs">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`tab ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                  {tab.id === "articles" && userArticles.length > 0 && (
                    <span className="tab-count">{userArticles.length}</span>
                  )}
                </button>
              ))}
            </div>

            {/* ВАШИ СТАТЬИ */}
            {activeTab === "articles" && (
              <div className="tab-content">
                {userArticles.length === 0 ? (
                  <div className="empty-state">
                    <h3>У вас пока нет статей</h3>
                    <p>Поделитесь своим взглядом на мир — напишите первую статью!</p>
                    <Link to="/create-article" className="btn-create mt-6">
                      Написать статью
                    </Link>
                  </div>
                ) : (
                  <div className="articles-grid">
                    {userArticles.map(article => (
                      <article key={article._id} className="saved-card">
                        <Link to={`/article/${article.slug}`} className="article-link">
                          <img src={article.image} alt={article.title} />
                        </Link>
                        <div className="saved-info">
                          <span className="tag">{article.categoryId?.name || "Статья"}</span>
                          <h3>{article.title}</h3>
                          <p className="meta">
                            Опубликовано {article.date} • {article.views || 0} просмотров
                          </p>

                          <div className="article-actions">
                            <Link
                              to={`/article/${article.slug}/edit`}
                              className="btn-small edit"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Редактировать
                            </Link>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(article.slug);
                              }}
                              className="btn-small danger"
                            >
                              Удалить
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* СОХРАНЁННЫЕ */}
            {activeTab === "saved" && (
              <div className="tab-content">
                {savedArticles.length === 0 ? (
                  <p className="empty">Вы пока ничего не сохранили</p>
                ) : (
                  <div className="articles-grid">
                    {savedArticles.map(article => (
                      <article key={article._id || article.slug} className="saved-card">
                        <Link to={`/article/${article.slug}`} className="article-link">
                          <img src={article.image} alt={article.title} />
                        </Link>
                        <div className="saved-info">
                          <span className="tag">{article.categoryId?.name || "Article"}</span>
                          <h3>{article.title}</h3>
                          <p className="meta">Сохранено {article.date}</p>
                          <button
                            className="remove-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveSaved(article.slug);
                            }}
                          >
                            Удалить
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ИСТОРИЯ */}
            {activeTab === "history" && (
              <div className="tab-content">
                {readingHistory.length === 0 ? (
                  <p className="empty">История пуста</p>
                ) : (
                  <div className="articles-grid">
                    {readingHistory.map(article => (
                      <article key={article._id} className="saved-card history">
                        <Link to={`/article/${article.slug}`}>
                          <img src={article.image} alt="" />
                          <div className="saved-info">
                            <h3>{article.title}</h3>
                            <p className="meta">Прочитано {article.date}</p>
                          </div>
                        </Link>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* КОММЕНТАРИИ */}
            {activeTab === "comments" && (
              <div className="tab-content">
                {userComments.length === 0 ? (
                  <p className="empty">Вы ещё не оставляли комментариев</p>
                ) : (
                  <div className="comments-list">
                    {userComments.map(c => (
                      <div key={c._id} className="user-comment">
                        <div className="comment-header">
                          <strong>На статью:</strong> 
                          <Link to={`/article/${c.articleSlug}`}>
                            {c.articleSlug}
                          </Link>
                        </div>
                        <p>{c.text}</p>
                        <span className="comment-date">{c.timeAgo || "Недавно"}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ПОДПИСКА */}
            {activeTab === "subscription" && (
              <div className="tab-content">
                <div className="subscription-card">
                  <div className="plan">Universal Premium</div>
                  <div className="price">590 ₽<span>/мес</span></div>
                  <div className="status active">Активна до 18 марта 2026</div>
                  <button className="btn-manage">Управление подпиской</button>
                </div>
              </div>
            )}

            {/* НАСТРОЙКИ */}
            {activeTab === "settings" && (
              <div className="tab-content">
                <p className="empty">Настройки профиля — скоро!</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}