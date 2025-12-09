// src/models/HeroSlide.js  ← ОТДЕЛЬНАЯ КОЛЛЕКЦИЯ, КАК ТЫ ХОТЕЛ
const heroSlideSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: String,
  date: String,
  readTime: String,
  authorName: String,
  authorAvatar: String,
  image: { type: String, required: true },
  articleSlug: String,                    
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

heroSlideSchema.index({ order: 1 });

export default mongoose.model("HeroSlide", heroSlideSchema);