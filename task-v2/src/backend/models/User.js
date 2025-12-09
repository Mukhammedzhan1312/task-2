const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  avatar: {
    type: String,
    default: function () {
      return `https://ui-avatars.com/api/?name=${encodeURIComponent(this.name || "User")}&background=00d4ff&color=fff&bold=true&size=128`;
    }
  },
  role: { type: String, enum: ["user", "admin", "editor"], default: "user" },
  premiumUntil: { type: Date },
}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model("User", userSchema);