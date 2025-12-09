const mongoose = require("mongoose");

const authorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  avatar: { type: String },
  bio: { type: String, default: "Пишет о технологиях, дизайне и будущем" },
  role: { type: String, default: "Автор" },
}, { timestamps: true });

module.exports = mongoose.models.Author || mongoose.model("Author", authorSchema);