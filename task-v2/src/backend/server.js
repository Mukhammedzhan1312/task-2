// backend/server.js — ФИНАЛЬНАЯ ВЕРСИЯ 2025 — С ПОЛНЫМ MIDDLEWARE!
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/universal-mag")
  .then(() => console.log("MongoDB подключён"))
  .catch(err => console.error("Ошибка MongoDB:", err));

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, lowercase: true },
  password: String,
  avatar: String,
  role: { type: String, default: "reader" },
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model("User", userSchema);

const categorySchema = new mongoose.Schema({ name: String, slug: String, color: String });
const Category = mongoose.model("Category", categorySchema);

const articleSchema = new mongoose.Schema({
  title: String,
  slug: { type: String, unique: true },
  excerpt: String,
  content: String,
  image: String,
  date: String,
  readTime: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // ← ВАЖНО!
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  isFeatured: { type: Boolean, default: false },
  isBig: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});
const Article = mongoose.model("Article", articleSchema);

const commentSchema = new mongoose.Schema({
  name: String,
  text: String,
  avatar: String,
  timeAgo: String,
  articleSlug: String,
  createdAt: { type: Date, default: Date.now }
});
const Comment = mongoose.model("Comment", commentSchema);

const JWT_SECRET = process.env.JWT_SECRET || "universal-secret-key-2025";

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Токен отсутствует" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "Пользователь не найден" });

    req.user = user;
    req.userId = user._id.toString();
    next();
  } catch (err) {
    return res.status(401).json({ message: "Неверный или просроченный токен" });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Доступ запрещён. Только аддля админа" });
  }
  next();
};
const ownerOrAdmin = async (req, res, next) => {
  try {
    const article = await Article.findOne({ slug: req.params.slug });
    if (!article) return res.status(404).json({ message: "Статья не найдена" });

    const isOwner = article.author.toString() === req.userId;
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Нет прав на это действие" });
    }

    req.article = article;
    next();
  } catch (err) {
    res.status(500).json({ message: "Ошибка проверки прав" });
  }
};

app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Заполните все поля" });

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(400).json({ message: "Email уже занят" });

    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=00d4ff&color=fff&bold=true`
    });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "30d" });
    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar, role: user.role }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ message: "Неверный email или пароль" });
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "30d" });
    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar, role: user.role }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.get("/api/articles", async (req, res) => {
  try {
    const articles = await Article.find()
      .sort({ createdAt: -1 })
      .populate("categoryId", "name slug color")
      .populate("author", "name avatar");
    res.json(articles);
  } catch (err) {
    res.status(500).json({ message: "Ошибка загрузки статей" });
  }
});

app.get("/api/articles/:slug", async (req, res) => {
  try {
    const article = await Article.findOne({ slug: req.params.slug })
      .populate("categoryId", "name slug color")
      .populate("author", "name avatar");
    if (!article) return res.status(404).json({ message: "Статья не найдена" });
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: "Ошибка" });
  }
});

app.get("/api/categories", async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

app.get("/api/comments", async (req, res) => {
  const comments = await Comment.find().sort({ createdAt: -1 });
  res.json(comments);
});

app.get("/api/comments/:articleSlug", async (req, res) => {
  const comments = await Comment.find({ articleSlug: req.params.articleSlug }).sort({ createdAt: -1 });
  res.json(comments);
});

app.post("/api/comments", async (req, res) => {
  const comment = await Comment.create(req.body);
  res.json(comment);
});

app.post("/api/articles", authenticate, async (req, res) => {
  try {
    const { title, slug, excerpt, content, image, categoryId, readTime, isBig } = req.body;
    if (!title || !slug || !content) {
      return res.status(400).json({ message: "Заполните обязательные поля" });
    }

    const existing = await Article.findOne({ slug });
    if (existing) return res.status(400).json({ message: "Такой URL уже существует" });

    const article = await Article.create({
      title, slug, excerpt, content, image, categoryId, readTime, isBig,
      author: req.user._id,
      date: new Date().toLocaleDateString("ru-RU"),
    });

    const populated = await Article.findById(article._id)
      .populate("categoryId", "name slug")
      .populate("author", "name avatar");

    res.status(201).json({ success: true, article: populated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка создания статьи" });
  }
});

app.put("/api/articles/:slug", authenticate, ownerOrAdmin, async (req, res) => {
  const updated = await Article.findByIdAndUpdate(req.article._id, req.body, { new: true })
    .populate("categoryId", "name slug")
    .populate("author", "name avatar");
  res.json({ success: true, article: updated });
});

app.delete("/api/articles/:slug", authenticate, ownerOrAdmin, async (req, res) => {
  await Article.findByIdAndDelete(req.article._id);
  await Comment.deleteMany({ articleSlug: req.params.slug });
  res.json({ success: true, message: "Статья удалена" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Universal Magazine Backend 2025 — запущен на http://localhost:${PORT}`);
  console.log("Middleware: authenticate, ownerOrAdmin — работают!");
  console.log("ТЫ — FULLSTACK БОГ 2025 ГОДА");
});