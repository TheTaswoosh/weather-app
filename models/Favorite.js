const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  city: { type: String, required: true },
  country: String,
  latitude: Number,
  longitude: Number,
  nickname: String,
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Favorite', favoriteSchema);