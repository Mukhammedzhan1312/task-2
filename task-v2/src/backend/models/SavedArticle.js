const mongoose = require("mongoose");

const savedArticleSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  article: { type: mongoose.Schema.Types.ObjectId, ref: "Article", required: true },
}, { timestamps: true });

savedArticleSchema.index({ user: 1, article: 1 }, { unique: true });

module.exports = mongoose.models.SavedArticle || mongoose.model("SavedArticle", savedArticleSchema);