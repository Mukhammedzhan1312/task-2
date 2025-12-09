const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true },
  article: { type: mongoose.Schema.Types.ObjectId, ref: "Article", required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  parentComment: { type: mongoose.Schema.Types.ObjectId, ref: "Comment", default: null },
}, { timestamps: true });

commentSchema.index({ article: 1, createdAt: -1 });

module.exports = mongoose.models.Comment || mongoose.model("Comment", commentSchema);