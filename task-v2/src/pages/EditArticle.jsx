// src/pages/EditArticle.jsx — ФИНАЛЬНАЯ РАБОЧАЯ ВЕРСИЯ 2025 — 100% РАБОТАЕТ!
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import "./CreateArticle.css";

const API_URL = "http://localhost:5000/api";

export default function EditArticle() {
  const { slug } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    image: "",
    categoryId: "",
    paragraph1: "",
    paragraph2: "",
    subtitle1: "",
    paragraph3: "",
    figureImage: "",
    figureCaption: "",
    quoteText: "",
    quoteAuthor: "",
    paragraph4: "",
    isBig: false,
  });

  useEffect(() => {
    if (!user || !token) {
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        // Загружаем статью
        const articleRes = await axios.get(`${API_URL}/articles/${slug}`);
        const article = articleRes.data;

        // КЛЮЧЕВОЕ ИСПРАВЛЕНИЕ: Сравниваем ID как строки!
        const articleAuthorId = article.author?._id?.toString() || article.author?.toString();
        const currentUserId = user.id?.toString() || user._id?.toString();

        if (articleAuthorId !== currentUserId) {
          alert("Это не ваша статья!");
          navigate("/profile");
          return;
        }

        // Заполняем форму
        setForm({
          title: article.title || "",
          slug: article.slug || "",
          excerpt: article.excerpt || "",
          image: article.image || "",
          categoryId: article.categoryId?._id || article.categoryId || "",
          paragraph1: article.paragraph1 || "",
          paragraph2: article.paragraph2 || "",
          subtitle1: article.subtitle1 || "",
          paragraph3: article.paragraph3 || "",
          figureImage: article.figureImage || "",
          figureCaption: article.figureCaption || "",
          quoteText: article.quoteText || "",
          quoteAuthor: article.quoteAuthor || "",
          paragraph4: article.paragraph4 || "",
          isBig: article.isBig || false,
        });

        // Загружаем категории
        const catRes = await axios.get(`${API_URL}/categories`);
        setCategories(catRes.data);

      } catch (err) {
        console.error("Ошибка загрузки статьи:", err);
        alert("Статья не найдена или ошибка сервера");
        navigate("/profile");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug, user, token, navigate]);

  // Авто-slug при изменении заголовка
  const handleTitleChange = (value) => {
    const newSlug = value
      .toLowerCase()
      .replace(/[^а-яёa-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim() || "untitled";

    setForm({ ...form, title: value, slug: newSlug });
  };

  // Сохранение
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.slug.trim()) {
      alert("Заголовок и URL обязательны!");
      return;
    }

    setSaving(true);

    try {
      await axios.put(`${API_URL}/articles/${slug}`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      alert("Статья успешно обновлена!");
      navigate(`/article/${form.slug}`);
    } catch (err) {
      alert(err.response?.data?.message || "Ошибка при сохранении");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  // Удаление
  const handleDelete = async () => {
    if (!confirm("Удалить статью навсегда? Это действие нельзя отменить.")) return;

    setDeleting(true);

    try {
      await axios.delete(`${API_URL}/articles/${slug}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Статья удалена");
      navigate("/profile");
    } catch (err) {
      alert("Ошибка удаления: " + (err.response?.data?.message || "Попробуйте позже"));
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <div className="loader-full"><div className="loader-text">Загрузка статьи...</div></div>;
  }

  return (
    <div className="create-article-page">
      <div className="container py-12">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">Редактировать статью</h1>
          <p className="text-xl text-gray-600 mb-10">
            Вносите изменения — и мир увидит обновлённую версию
          </p>

          <form onSubmit={handleSubmit} className="create-form space-y-10">

            {/* Заголовок + Slug */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-lg font-medium mb-3">Заголовок *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="The joy of replicas..."
                  className="w-full text-3xl font-bold px-6 py-4 rounded-xl border"
                  required
                />
              </div>
              <div>
                <label className="block text-lg font-medium mb-3">URL (slug) *</label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="replica-cars-5-million"
                  className="w-full px-6 py-4 rounded-xl border font-mono"
                  required
                />
              </div>
            </div>

            {/* Обложка + Категория */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-lg font-medium mb-3">Обложка (URL)</label>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-6 py-4 rounded-xl border"
                />
              </div>
              <div>
                <label className="block text-lg font-medium mb-3">Категория</label>
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className="w-full px-6 py-4 rounded-xl border"
                >
                  <option value="">Выберите категорию</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Краткое описание */}
            <div>
              <label className="block text-lg font-medium mb-3">Краткое описание</label>
              <textarea
                rows="3"
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                placeholder="Кратко о чём статья..."
                className="w-full px-6 py-4 rounded-xl border"
              />
            </div>

            {/* Контент */}
            <div className="bg-gray-50 p-8 rounded-2xl space-y-8">
              <h2 className="text-2xl font-bold">Контент статьи</h2>

              <textarea placeholder="Параграф 1" rows="4" value={form.paragraph1} onChange={e => setForm({ ...form, paragraph1: e.target.value })} className="w-full p-5 rounded-xl border" />
              <textarea placeholder="Параграф 2" rows="4" value={form.paragraph2} onChange={e => setForm({ ...form, paragraph2: e.target.value })} className="w-full p-5 rounded-xl border" />
              <input placeholder="Подзаголовок" value={form.subtitle1} onChange={e => setForm({ ...form, subtitle1: e.target.value })} className="w-full p-5 rounded-xl border text-2xl font-bold" />
              <textarea placeholder="Параграф 3" rows="5" value={form.paragraph3} onChange={e => setForm({ ...form, paragraph3: e.target.value })} className="w-full p-5 rounded-xl border" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input placeholder="URL картинки внутри статьи" value={form.figureImage} onChange={e => setForm({ ...form, figureImage: e.target.value })} className="w-full p-5 rounded-xl border" />
                <input placeholder="Подпись к картинке" value={form.figureCaption} onChange={e => setForm({ ...form, figureCaption: e.target.value })} className="w-full p-5 rounded-xl border" />
              </div>

              <textarea placeholder="Цитата" rows="3" value={form.quoteText} onChange={e => setForm({ ...form, quoteText: e.target.value })} className="w-full p-5 rounded-xl border font-serif text-xl italic" />
              <input placeholder="Автор цитаты" value={form.quoteAuthor} onChange={e => setForm({ ...form, quoteAuthor: e.target.value })} className="w-full p-5 rounded-xl border" />
              <textarea placeholder="Заключительный параграф" rows="5" value={form.paragraph4} onChange={e => setForm({ ...form, paragraph4: e.target.value })} className="w-full p-5 rounded-xl border" />

              <label className="flex items-center gap-3 text-lg cursor-pointer">
                <input type="checkbox" checked={form.isBig} onChange={e => setForm({ ...form, isBig: e.target.checked })} className="w-6 h-6 accent-blue-600" />
                <span>Сделать главной статьёй на главной странице</span>
              </label>
            </div>

            {/* Кнопки */}
            <div className="flex gap-6 mt-12 pt-8 border-t-2 border-gray-200">
              <button type="submit" disabled={saving} className="btn-publish">
                {saving ? "Сохранение..." : "Сохранить изменения"}
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="btn-cancel bg-red-600 hover:bg-red-700 text-white"
              >
                {deleting ? "Удаление..." : "Удалить статью"}
              </button>
              <button type="button" onClick={() => navigate(-1)} className="btn-cancel">
                Отмена
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}