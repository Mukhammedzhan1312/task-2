// // import './Article.css'

// // export default function Article() {

// //   return (
// //     <>

// //       {/* ОСНОВНОЙ КОНТЕНТ */}
// //       <main className="container article-container">
// //         <article className="single-article">
// //           <header className="article-hero">
// //             <div className="article-meta-top">
// //               <span className="category-tag">Cars</span>
// //               <span className="reading-time">8 мин чтения</span>
// //               <span className="date">Jan 18, 2025</span>
// //             </div>
// //             <h1 className="article-title">
// //               The joy of replicas: A $5 million car for $50,000
// //             </h1>
// //             <p className="article-lead">
// //               The 31-year-old self-taught engineer and former amateur racer spends his days building artful recreations of the world’s most coveted classic cars — and he’s not alone.
// //             </p>

// //             <div className="author-box">
// //               <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Jessica Miller" />
// //               <div>
// //                 <a href="/author" className="author-name"><strong>Jessica Miller</strong></a>
// //                 <p>Automotive correspondent</p>
// //               </div>
// //               <div className="share-buttons">
// //                 <button aria-label="Twitter"><i className="fab fa-twitter"></i></button>
// //                 <button aria-label="Facebook"><i className="fab fa-facebook-f"></i></button>
// //                 <button aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></button>
// //                 <button aria-label="Copy link"><i className="fas fa-link"></i></button>
// //               </div>
// //             </div>
// //           </header>

// //           <div className="article-content-body">
// //             <img
// //               src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800"
// //               alt="Replica car"
// //               className="article-main-img"
// //             />

// //             <div className="prose">
// //               <p>В маленьком ангаре на окраине Лос-Анджелеса творится магия. Молодой инженер по имени Райан Шмитт собирает точные копии Ferrari 250 GTO, Porsche 917 и Bugatti Type 57 — автомобилей, за которые на аукционах просят от 30 до 70 миллионов долларов.</p>
// //               <p>Его копии стоят от 50 до 120 тысяч долларов. И они ездят. И звучат. И пахнут так же, как оригиналы 60-х.</p>

// //               <h2>Почему это не просто «кит-кар»?</h2>
// //               <p>Райан не просто ставит стеклопластиковый кузов на шасси Mazda Miata. Он сканирует оригиналы лазером, заказывает литьё у тех же литейных заводов, что работали в 50–60-е, использует те же сорта алюминия и даже воссоздаёт запах кожи и масла того времени.</p>

// //               <figure>
// //                 <img src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2000" alt="Engine detail" />
// //                 <figcaption>Двигатель собирается вручную. Каждый болт — копия оригинального.</figcaption>
// //               </figure>

// //               <p>«Люди думают, что это подделки. Это не так. Это — дань уважения. Оригиналы стоят в музеях под стеклом. Мои машины живут. Они едут по дорогам, участвуют в ралли, и их водят те, кто никогда не смог бы купить оригинал», — говорит Райан.</p>

// //               <blockquote>
// //                 «Я не делаю фейк. Я делаю воспоминания.»
// //                 <cite>— Райан Шмитт, основатель Superformance West</cite>
// //               </blockquote>

// //               <h2>Рост рынка реплик</h2>
// //               <p>За последние 5 лет рынок качественных реплик вырос в 12 раз. Только в США сейчас более 40 сертифицированных производителей, которые делают всё — от Shelby Cobra до Lamborghini Miura.</p>
// //             </div>

// //             <footer className="article-footer">
// //               <div className="tags">
// //                 <a href="#">Cars</a>
// //                 <a href="#">Engineering</a>
// //                 <a href="#">Design</a>
// //                 <a href="#">Culture</a>
// //               </div>
// //               <div className="share-final">
// //                 <span>Поделиться:</span>
// //                 <button><i className="fab fa-twitter"></i></button>
// //                 <button><i className="fab fa-facebook-f"></i></button>
// //                 <button><i className="fab fa-linkedin-in"></i></button>
// //               </div>
// //             </footer>
// //           </div>

// //           {/* ПОХОЖИЕ СТАТЬИ */}
// //           <section className="related-articles">
// //             <h3>Читайте также</h3>
// //             <div className="related-grid">
// //               <article className="related-card">
// //                 <img src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800" alt="" />
// //                 <h4>How Porsche Built the Perfect Sports Car</h4>
// //                 <p className="article-meta">Jan 16 • 10 мин</p>
// //               </article>
// //               <article className="related-card">
// //                 <img src="https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=800" alt="" />
// //                 <h4>The Secret Life of Car Designers</h4>
// //                 <p className="article-meta">Jan 12 • 6 мин</p>
// //               </article>
// //               <article className="related-card">
// //                 <img src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800" alt="" />
// //                 <h4>Why Manual Transmission Is Making a Comeback</h4>
// //                 <p className="article-meta">Jan 10 • 7 мин</p>
// //               </article>
// //             </div>
// //           </section>

// //           {/* ПОДПИСКА ВНУТРИ СТАТЬИ */}
// //           <section className="subscribe-inline">
// //             <div className="subscribe-inline-card">
// //               <h4>Получайте лучшие истории каждую неделю</h4>
// //               <form onSubmit={(e) => e.preventDefault()}>
// //                 <input type="email" placeholder="Ваш email" required />
// //                 <button type="submit">Подписаться</button>
// //               </form>
// //             </div>
// //           </section>
// //         </article>
// //       </main>
// //     </>
// //   )
// // }

// // src/pages/Article.jsx — ФИНАЛЬНАЯ, БЕЗОПАСНАЯ, КРАСИВАЯ ВЕРСИЯ 2025
// import { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import axios from "axios";
// import "./Article.css";

// const BASE_URL = "https://e02d4e8c909bc8ec.mokky.dev";

// export default function Article() {
//   const { slug } = useParams();

//   const [article, setArticle] = useState(null);
//   const [category, setCategory] = useState(null);
//   const [related, setRelated] = useState([]);
//   const [comments, setComments] = useState([]);

//   const [name, setName] = useState("");
//   const [text, setText] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [sending, setSending] = useState(false);

//   useEffect(() => {
//     fetchArticleData();
//   }, [slug]);

//   const fetchArticleData = async () => {
//     try {
//       setLoading(true);

//       const [articleRes, categoriesRes, allArticlesRes, commentsRes] =
//         await Promise.all([
//           axios.get(`${BASE_URL}/articles?slug=${slug}`),
//           axios.get(`${BASE_URL}/categories`),
//           axios.get(`${BASE_URL}/articles`),
//           axios.get(`${BASE_URL}/comments?articleSlug=${slug}`),
//         ]);

//       const currentArticle = articleRes.data[0];
//       if (!currentArticle) {
//         setArticle(null);
//         return;
//       }

//       setArticle(currentArticle);

//       // Находим категорию по categoryId
//       const cat = categoriesRes.data.find(
//         (c) => c.id === currentArticle.categoryId
//       );
//       setCategory(cat || { name: "Без категории", slug: "uncategorized" });

//       // Похожие статьи — из той же категории, кроме текущей
//       const relatedArticles = allArticlesRes.data
//         .filter(
//           (a) => a.categoryId === currentArticle.categoryId && a.slug !== slug
//         )
//         .slice(0, 3);
//       setRelated(relatedArticles);

//       setComments(commentsRes.data || []);
//     } catch (err) {
//       {
//         console.error("Ошибка загрузки статьи:", err);
//         alert("Не удалось загрузить статью. Попробуйте позже.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCommentSubmit = async (e) => {
//     e.preventDefault();
//     if (!name.trim() || !text.trim()) return;

//     setSending(true);

//     const newComment = {
//       name: name.trim(),
//       text: text.trim(),
//       avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
//         name
//       )}&background=00d4ff&color=fff&bold=true&size=64`,
//       timeAgo: "Только что",
//       articleSlug: slug, // ← обязательно для фильтрации!
//     };

//     try {
//       const res = await axios.post(`${BASE_URL}/comments`, newComment);

//       // Оптимистично добавляем комментарий
//       setComments((prev) => [res.data, ...prev]);
//       setName("");
//       setText("");
//     } catch (err) {
//       console.error("Ошибка отправки комментария:", err);
//       alert("Не удалось отправить комментарий. Попробуйте ещё раз.");
//     } finally {
//       setSending(false); // ← ВСЕГДА СРАБАТЫВАЕТ!
//     }
//   };

//   // Загрузка
//   if (loading) {
//     return (
//       <div className="loader-full">
//         <div className="loader-text">Загрузка статьи...</div>
//       </div>
//     );
//   }

//   // 404
//   if (!article) {
//     return (
//       <div className="container text-center py-20">
//         <h1 className="text-4xl font-bold mb-4">Статья не найдена</h1>
//         <Link to="/" className="text-blue-600 hover:underline">
//           ← Вернуться на главную
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <>
//       <main className="container article-container">
//         <article className="single-article">
//           {/* HERO СТАТЬИ */}
//           <header className="article-hero">
//             <div className="article-meta-top">
//               <span className="category-tag">{category.name}</span>
//               <span className="reading-time">
//                 {article.readTime || "8 мин чтения"}
//               </span>
//               <span className="date">{article.date}</span>
//             </div>

//             <h1 className="article-title">{article.title}</h1>
//             <p className="article-lead">{article.excerpt}</p>

//             <div className="author-box">
//               <img
//                 src={article.authorAvatar}
//                 alt={article.author}
//                 className="author-avatar"
//               />
//               <div>
//                 <Link
//                   to={`/author/${article.author
//                     ?.toLowerCase()
//                     .replace(" ", "-")}`}
//                   className="author-name"
//                 >
//                   <strong>{article.author}</strong>
//                 </Link>
//                 <p>Автор Universal Magazine</p>
//               </div>
//               <div className="share-buttons">
//                 <button aria-label="Twitter">
//                   <i className="fab fa-twitter"></i>
//                 </button>
//                 <button aria-label="Facebook">
//                   <i className="fab fa-facebook-f"></i>
//                 </button>
//                 <button aria-label="LinkedIn">
//                   <i className="fab fa-linkedin-in"></i>
//                 </button>
//                 <button aria-label="Copy link">
//                   <i className="fas fa-link"></i>
//                 </button>
//               </div>
//             </div>
//             <div className="article-content-body">
//               <img
//                 src={article.image}
//                 alt={article.title}
//                 className="article-main-img"
//               />

//               <div className="prose max-w-none">
//                 <p>{article.paragraph1}</p>
//                 <p>{article.paragraph2}</p>

//                 {article.subtitle1 && <h2>{article.subtitle1}</h2>}
//                 {article.paragraph3 && <p>{article.paragraph3}</p>}

//                 {(article.figureImage || article.figureCaption) && (
//                   <figure>
//                     {article.figureImage && (
//                       <img src={article.figureImage} alt="" />
//                     )}
//                     {article.figureCaption && (
//                       <figcaption>{article.figureCaption}</figcaption>
//                     )}
//                   </figure>
//                 )}

//                 <p>{article.paragraph4}</p>

//                 {(article.quoteText || article.quoteAuthor) && (
//                   <blockquote>
//                     «{article.quoteText}»<cite>— {article.quoteAuthor}</cite>
//                   </blockquote>
//                 )}

//                 {/* Добавишь ещё paragraph5, subtitle2 и т.д. — просто допишешь ниже */}
//               </div>
//             </div>
//           </header>

//           {/* КОНТЕНТ */}
//           <div className="article-content-body">
//             <footer className="article-footer">
//               <div className="tags">
//                 <Link to={`/category/${category.slug}`}>{category.name}</Link>
//                 <a href="#">Engineering</a>
//                 <a href="#">Design</a>
//                 <a href="#">Culture</a>
//               </div>
//               <div className="share-final">
//                 <span>Поделиться:</span>
//                 <button>
//                   <i className="fab fa-twitter"></i>
//                 </button>
//                 <button>
//                   <i className="fab fa-facebook-f"></i>
//                 </button>
//                 <button>
//                   <i className="fab fa-linkedin-in"></i>
//                 </button>
//               </div>
//             </footer>
//           </div>

//           {/* ПОХОЖИЕ СТАТЬИ */}
//           {related.length > 0 && (
//             <section className="related-articles">
//               <h3>Читайте также</h3>
//               <div className="related-grid">
//                 {related.map((rel) => (
//                   <article key={rel.id} className="related-card">
//                     <Link to={`/article/${rel.slug}`}>
//                       <img src={rel.image} alt={rel.title} />
//                       <h4>{rel.title}</h4>
//                       <p className="article-meta">
//                         {rel.date} • {rel.readTime}
//                       </p>
//                     </Link>
//                   </article>
//                 ))}
//               </div>
//             </section>
//           )}

//           {/* КОММЕНТАРИИ */}
//           <section className="comments-section">
//             <div className="container">
//               <h3>Комментарии ({comments.length})</h3>

//               <div className="comments-list">
//                 {comments.length === 0 ? (
//                   <p className="no-comments">
//                     Пока нет комментариев. Станьте первым!
//                   </p>
//                 ) : (
//                   comments.map((c) => (
//                     <div key={c.id} className="comment">
//                       <img
//                         src={c.avatar || "/default-avatar.png"}
//                         alt={c.name}
//                       />
//                       <div>
//                         <strong>{c.name}</strong>
//                         <span className="comment-time">{c.timeAgo}</span>
//                         <p>{c.text}</p>
//                       </div>
//                     </div>
//                   ))
//                 )}
//               </div>

//               <form className="comment-form" onSubmit={handleCommentSubmit}>
//                 <input
//                   type="text"
//                   placeholder="Ваше имя"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   required
//                 />
//                 <textarea
//                   placeholder="Ваш комментарий..."
//                   rows="4"
//                   value={text}
//                   onChange={(e) => setText(e.target.value)}
//                   required
//                 />
//                 <button type="submit" disabled={sending}>
//                   {sending ? "Отправляется..." : "Отправить"}
//                 </button>
//               </form>
//             </div>
//           </section>

//           {/* ПОДПИСКА */}
//           <section className="subscribe-inline">
//             <div className="subscribe-inline-card">
//               <h4>Получайте лучшие истории каждую неделю</h4>
//               <form onSubmit={(e) => e.preventDefault()}>
//                 <input type="email" placeholder="Ваш email" required />
//                 <button type="submit">Подписаться</button>
//               </form>
//             </div>
//           </section>
//         </article>
//       </main>
//     </>
//   );
// }

// src/pages/Article.jsx — 100% РАБОЧАЯ ВЕРСИЯ БЕЗ ОШИБОК 2025
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./Article.css";

const BASE_URL = "http://localhost:5000/api";

export default function Article() {
  const { slug } = useParams();

  const [article, setArticle] = useState(null);
  const [category, setCategory] = useState({ name: "Загрузка..." });
  const [author, setAuthor] = useState({ name: "Загрузка...", avatar: "" });
  const [related, setRelated] = useState([]);
  const [comments, setComments] = useState([]);

  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);

        // Получаем статью (уже с populate на бэкенде)
        const articleRes = await axios.get(`${BASE_URL}/articles/${slug}`);
        const currentArticle = articleRes.data;

        if (!currentArticle) {
          setArticle(null);
          return;
        }

        setArticle(currentArticle);

        // Категория
        setCategory(
          currentArticle.categoryId || {
            name: "Без категории",
            slug: "uncategorized",
          }
        );

        // Автор — безопасно
        setAuthor({
          name:
            currentArticle.author?.name || currentArticle.author || "Аноним",
          avatar:
            currentArticle.author?.avatar ||
            currentArticle.authorAvatar ||
            "https://ui-avatars.com/api/?name=Unknown&background=888&color=fff",
        });

        // Похожие статьи
        const allRes = await axios.get(`${BASE_URL}/articles`);
        const relatedArticles = allRes.data
          .filter(
            (a) =>
              a.categoryId?._id === currentArticle.categoryId?._id &&
              a.slug !== slug
          )
          .slice(0, 3);
        setRelated(relatedArticles);

        // Комментарии — если нет articleSlug, просто пусто
        try {
          const commRes = await axios.get(
            `${BASE_URL}/comments?articleSlug=${slug}`
          );
          setComments(commRes.data || []);
        } catch {
          setComments([]);
        }
      } catch (err) {
        console.error("Ошибка:", err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchArticle();
  }, [slug]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    setSending(true);

    const newComment = {
      name: name.trim(),
      text: text.trim(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        name
      )}&background=00d4ff&color=fff&bold=true`,
      timeAgo: "Только что",
      articleSlug: slug,
    };

    try {
      const res = await axios.post(`${BASE_URL}/comments`, newComment);
      setComments((prev) => [res.data, ...prev]);
      setName("");
      setText("");
    } catch (err) {
      console.error("Ошибка при отправке комментария:", err);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="loader-full">
        <div className="loader-text">Загрузка статьи...</div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Статья не найдена</h1>
        <Link to="/" className="text-blue-600 hover:underline">
          ← На главную
        </Link>
      </div>
    );
  }

  return (
    <>
      <main className="container article-container">
        <article className="single-article">
          <header className="article-hero">
            <div className="article-meta-top">
              <span className="category-tag">{category.name}</span>
              <span className="reading-time">
                {article.readTime || "8 мин чтения"}
              </span>
              <span className="date">{article.date}</span>
            </div>

            <h1 className="article-title">{article.title}</h1>
            <p className="article-lead">
              {article.excerpt || "Краткое описание отсутствует"}
            </p>

            <div className="author-box">
              <img
                src={author.avatar}
                alt={author.name}
                className="author-avatar"
              />
              <div>
                <Link
                  to={`/author/${author.name
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  className="author-name"
                >
                  <strong>{author.name}</strong>
                </Link>
                <p>Автор Universal Magazine</p>
              </div>
              <div className="share-buttons">
                <button aria-label="Twitter">
                  <i className="fab fa-twitter"></i>
                </button>
                <button aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </button>
                <button aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </button>
                <button aria-label="Copy link">
                  <i className="fas fa-link"></i>
                </button>
              </div>
            </div>
          </header>

    <div className="article-content-body">
  <img src={article.image} alt={article.title} className="article-main-img" />

  <div className="prose max-w-none">
    {/* Если старое поле content есть — показываем его */}
    {article.content ? (
      <div dangerouslySetInnerHTML={{ __html: article.content }} />
    ) : (
      <>
        <p>{article.paragraph1 || "Текст статьи пока не заполнен."}</p>
        <p>{article.paragraph2}</p>

        {article.subtitle1 && <h2>{article.subtitle1}</h2>}
        {article.paragraph3 && <p>{article.paragraph3}</p>}

        {(article.figureImage || article.figureCaption) && (
          <figure>
            {article.figureImage && <img src={article.figureImage} alt="" />}
            {article.figureCaption && <figcaption>{article.figureCaption}</figcaption>}
          </figure>
        )}

        <p>{article.paragraph4}</p>

        {(article.quoteText || article.quoteAuthor) && (
          <blockquote>
            «{article.quoteText}»
            <cite>— {article.quoteAuthor || "Аноним"}</cite>
          </blockquote>
        )}
      </>
    )}
  </div>
</div>

          {/* ПОХОЖИЕ СТАТЬИ */}
          {related.length > 0 && (
            <section className="related-articles">
              <h3>Читайте также</h3>
              <div className="related-grid">
                {related.map((rel) => (
                  <article key={rel._id || rel.slug} className="related-card">
                    <Link to={`/article/${rel.slug}`}>
                      <img src={rel.image} alt={rel.title} />
                      <h4>{rel.title}</h4>
                      <p className="article-meta">
                        {rel.date} • {rel.readTime}
                      </p>
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* КОММЕНТАРИИ */}
          <section className="comments-section">
            <div className="container">
              <h3>Комментарии ({comments.length})</h3>
              <div className="comments-list">
                {comments.length === 0 ? (
                  <p className="no-comments">
                    Пока нет комментариев. Будьте первым!
                  </p>
                ) : (
                  comments.map((c) => (
                    <div key={c._id || Math.random()} className="comment">
                      <img src={c.avatar} alt={c.name} />
                      <div>
                        <strong>{c.name}</strong>
                        <span className="comment-time">
                          {c.timeAgo || "Недавно"}
                        </span>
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
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <textarea
                  placeholder="Ваш комментарий..."
                  rows="4"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  required
                />
                <button type="submit" disabled={sending}>
                  {sending ? "Отправка..." : "Отправить"}
                </button>
              </form>
            </div>
          </section>

          <section className="subscribe-inline">
            <div className="subscribe-inline-card">
              <h4>Получайте лучшие истории каждую неделю</h4>
              <form onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Ваш email" required />
                <button type="submit">Подписаться</button>
              </form>
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
