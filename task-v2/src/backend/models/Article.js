// backend/server.js — ДОБАВЛЕНЫ ПОЛЯ ПО ЧАСТЯМ
const articleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: String,
  content: String, // можно оставить для старых статей

  // ← НОВЫЕ ПОЛЯ ДЛЯ РАЗДЕЛЁННОГО КОНТЕНТА
  paragraph1: String,
  paragraph2: String,
  subtitle1: String,
  paragraph3: String,
  figureImage: String,
  figureCaption: String,
  quoteText: String,
  quoteAuthor: String,
  paragraph4: String,

  image: String,
  date: String,
  readTime: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: "Author" },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  isFeatured: { type: Boolean, default: false },
  isBig: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Article || mongoose.model("Article", articleSchema);