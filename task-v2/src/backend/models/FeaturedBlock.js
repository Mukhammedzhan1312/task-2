const mongoose = require("mongoose");

const featuredBlockSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ["hero", "featured-big", "featured-small", "popular", "bloom", "readers-choice", "career", "mini", "column"]
  },
  title: String,
  excerpt: String,
  image: String,
  article: { type: mongoose.Schema.Types.ObjectId, ref: "Article" },
  order: { type: Number, default: 0 },
  isBig: Boolean,
  views: Number,
  quote: String,
}, { timestamps: true });

featuredBlockSchema.index({ type: 1, order: 1 });

module.exports = mongoose.models.FeaturedBlock || mongoose.model("FeaturedBlock", featuredBlockSchema);