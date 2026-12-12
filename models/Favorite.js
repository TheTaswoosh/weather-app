const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: String,
  latitude: Number,
  longitude: Number,
  nickname: { type: String, trim: true },
  notes: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Favorite', favoriteSchema);
