const express = require('express');
const mongoose = require('mongoose');
const { getCurrentWeather, getForecast } = require('../services/weatherService');
const Favorite = require('../models/Favorite');

const router = express.Router();

// helper so the list page can be re-rendered with an error / old form values
async function renderList(res, error = null, form = {}) {
    const favorites = await Favorite.find().sort({ createdAt: -1 });
    res.render('favorites', { title: 'Favorites', favorites, error, form });
}

// looks up a favorite by id, sends 404 if the id is bad or doesn't exist
async function findFavorite(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        res.status(404).render('404', { title: 'Not Found' });
        return null;
    }
    const favorite = await Favorite.findById(req.params.id);
    if (!favorite) {
        res.status(404).render('404', { title: 'Not Found' });
        return null;
    }
    return favorite;
}

router.get('/', async (req, res) => {
    await renderList(res);
});

// add a favorite - checks the city against the API first and saves the
// city/state the API returns (not what the user typed)
router.post('/', async (req, res) => {
    const { city, state, nickname, notes } = req.body;

    let weather;
    try {
        weather = await getCurrentWeather(city, state);
    } catch {
        return renderList(res, 'Could not find that city. Check the city and state and try again.', req.body);
    }

    const exists = await Favorite.findOne({ city: weather.city, state: weather.state });
    if (exists) {
        return renderList(res, `${weather.city}, ${weather.state} is already in your favorites.`, req.body);
    }

    await Favorite.create({
        city: weather.city,
        state: weather.state,
        country: weather.country,
        latitude: weather.latitude,
        longitude: weather.longitude,
        nickname,
        notes
    });

    res.redirect('/favorites');
});

// detail page with current weather + 5 day forecast
router.get('/:id', async (req, res) => {
    const favorite = await findFavorite(req, res);
    if (!favorite) return;

    let weather = null;
    let forecast = [];
    let error = null;
    try {
        [weather, forecast] = await Promise.all([
            getCurrentWeather(favorite.city, favorite.state),
            getForecast(favorite.city, favorite.state)
        ]);
    } catch {
        error = 'Could not load weather for this city right now.';
    }

    res.render('favorite-detail', { title: favorite.nickname || favorite.city, favorite, weather, forecast, error });
});

router.get('/:id/edit', async (req, res) => {
    const favorite = await findFavorite(req, res);
    if (!favorite) return;
    res.render('favorite-edit', { title: 'Edit Favorite', favorite });
});

router.post('/:id/edit', async (req, res) => {
    const favorite = await findFavorite(req, res);
    if (!favorite) return;

    favorite.nickname = req.body.nickname;
    favorite.notes = req.body.notes;
    await favorite.save();

    res.redirect(`/favorites/${favorite._id}`);
});

router.post('/:id/delete', async (req, res) => {
    if (mongoose.isValidObjectId(req.params.id)) {
        await Favorite.findByIdAndDelete(req.params.id);
    }
    res.redirect('/favorites');
});

module.exports = router;
