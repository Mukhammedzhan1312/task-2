const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  color: { type: String, default: "#00d4ff" },
}, { timestamps: true });

module.exports = mongoose.models.Category || mongoose.model("Category", categorySchema);