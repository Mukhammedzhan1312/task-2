// src/pages/Home.jsx — ФИНАЛЬНАЯ ВЕРСИЯ 2025 — ПОЛУЧАЕТ ИМЯ КАТЕГОРИИ И АВТОРА!
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Home.css";

const BASE_URL = "http://localhost:5000/api";

export default function Home() {
  const [hero, setHero] = useState(null);
  const [featuredBig, setFeaturedBig] = useState(null);
  const [featuredSmall, setFeaturedSmall] = useState([]);
  const [popular, setPopular] = useState([]);
  const [columns, setColumns] = useState([]);
  const [bloom, setBloom] = useState(null);
  const [readersChoice, setReadersChoice] = useState(null);
  const [careerArticle, setCareerArticle] = useState(null);
  const [miniArticles, setMiniArticles] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [articlesRes] = await Promise.all([
          axios.get(`${BASE_URL}/articles`),
        ]);

        const allArticles = articlesRes.data;

        // HERO
        const heroArticle = allArticles.find(a => a.isFeatured) || allArticles[0];
        setHero({
          title: heroArticle.title,
          image: heroArticle.image,
          slug: heroArticle.slug,
          date: heroArticle.date,
          readTime: heroArticle.readTime,
          author: heroArticle.author?.name || "Аноним",
          category: heroArticle.categoryId?.name || "Без категории",
        });

        // Главная большая статья
        setFeaturedBig(allArticles.find(a => a.isBig) || allArticles[0]);
        setFeaturedSmall(allArticles.filter(a => !a.isBig).slice(0, 4));

        // Популярное
        setPopular(allArticles.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5));

        // READERS CHOICE
        setReadersChoice(allArticles.find(a => a.views > 20000) || allArticles[2]);

        // CAREER
        setCareerArticle(allArticles.find(a => a.title.toLowerCase().includes("interview")) || allArticles[5]);

        // MINI
        setMiniArticles(allArticles.slice(-3));

        // BLOOM
        setBloom({
          title: "Tech Revolution",
          subtitle: "How AI Changed the World Forever",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
          slug: "tech-revolution-2025"
        });

        // Columns
        setColumns([
          { 
            quote: "Innovation distinguishes between a leader and a follower.", 
            name: "Steve Jobs", 
            role: "Apple Founder", 
            avatar: "https://randomuser.me/api/portraits/men/45.jpg" 
          }
        ]);

      } catch (err) {
        console.error("Ошибка загрузки главной:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (loading) {
    return (
      <div className="loader-full">
        <div className="loader-text">Загрузка лучших историй Universal...</div>
      </div>
    );
  }

  return (
    <>
      {/* HERO */}
      {hero && (
        <section className="hero-section">
          <div className="hero-bg">
            <img src={hero.image} alt={hero.title} className="hero-image" />
          </div>
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="hero-content">
              <span className="category-tag">{hero.category}</span>
              <h1 className="hero-title">{hero.title}</h1>
              <div className="hero-meta">
                <span>{hero.date}</span> • <span>{hero.readTime}</span> • by {hero.author}
              </div>
              <Link to={`/article/${hero.slug}`} className="hero-cta">
                Читать статью
              </Link>
            </div>
          </div>
        </section>
      )}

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
                        <span className="featured-tag">
                          {featuredBig.categoryId?.name || "Статья"}
                        </span>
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
                    <article key={item.id} className="featured-small">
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
                  <h3 className="sidebar-title"><span>Popular</span></h3>
                  {popular.map(item => (
                    <article key={item.id} className="popular-item">
                      <Link to={`/article/${item.slug}`}>
                        <img src={item.image} alt="" />
                        <div>
                          <span className="popular-tag">
                            {item.categoryId?.name || "Hot"}
                          </span>
                          <h4>{item.title}</h4>
                          <div className="author-mini">
                            <strong>By {item.author?.name || item.author}</strong> · {item.views?.toLocaleString() || "1k"}
                          </div>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>

                <div className="columns-sidebar">
                  <h3 className="sidebar-title">Columns</h3>
                  {columns.map(col => (
                    <article key={col.name} className="column-item">
                      <p className="quote">"{col.quote}"</p>
                      <div className="author">
                        <img src={col.avatar} alt="" />
                        <div>
                          <strong>{col.name}</strong>
                          <span>{col.role}</span>
                        </div>
                      </div>
                    </article>
                  ))}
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
                <img src={bloom.image} alt="" className="parallax-img" />
              </div>
              <div className="bloom-overlay"></div>
              <div className="bloom-content">
                <h2 className="bloom-title">
                  {bloom.title}<br />
                  <span className="bloom-subtitle">{bloom.subtitle}</span>
                </h2>
                <Link to={`/article/${bloom.slug}`} className="bloom-btn">
                  <span>Read the story</span>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* READERS CHOICE */}
        {readersChoice && (
          <section className="readers-choice-section">
            <div className="container">
              <div className="readers-grid">
                <article className="readers-main">
                  <div className="hot-tag">Hot</div>
                  <img src={readersChoice.image} alt="" />
                  <div className="readers-overlay"></div>
                  <div className="readers-content">
                    <div className="author-info">
                      <img src={readersChoice.author?.avatar || readersChoice.authorAvatar} alt="" />
                      <div>
                        <strong>By {readersChoice.author?.name || readersChoice.author}</strong>
                        <span>Photographer</span>
                      </div>
                    </div>
                    <h2>{readersChoice.title}</h2>
                    <Link to={`/article/${readersChoice.slug}`} className="readers-btn">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14M13 5l6 7-6 7" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      Watch photos 26 photos
                    </Link>
                  </div>
                </article>

                <div className="readers-sidebar">
                  {careerArticle && (
                    <article className="career-card">
                      <div className="career-tag">Careers</div>
                      <img src={careerArticle.image} alt="" />
                      <div className="career-content">
                        <h3>{careerArticle.title}</h3>
                        <p>{careerArticle.excerpt}</p>
                        <Link to={`/article/${careerArticle.slug}`} className="career-btn">
                          Read more
                        </Link>
                      </div>
                    </article>
                  )}

                  <div className="mini-cards">
                    {miniArticles.map(m => (
                      <article key={m.id} className="mini-card">
                        <h4>{m.title}</h4>
                        <p>{m.excerpt}</p>
                        <time>{m.date}</time>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ПОДПИСКА */}
        <section className="subscribe-premium">
          <div className="container">
            <div className="subscribe-card">
              <div className="subscribe-bg"></div>
              <div className="subscribe-content">
                <h2>Never miss <br /><span className="gradient-text">the best stories</span></h2>
                <p className="subtitle">
                  Join 127,000+ readers who get curated stories every week.<br />
                  First month — just $1.
                </p>
                <form onSubmit={e => e.preventDefault()}>
                  <div className="input-wrapper">
                    <input type="email" placeholder="Your email" required />
                    <span className="input-line"></span>
                  </div>
                  <button type="submit" className="subscribe-cta">
                    <span>Start reading</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M13 5l6 7-6 7" stroke="currentColor" strokeWidth="2.5"/>
                    </svg>
                  </button>
                </form>
                <p className="trust">No spam · Cancel anytime · Secure payment</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}