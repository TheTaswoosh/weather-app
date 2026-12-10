const express = require('express');
const {getCurrentWeather} = require('../services/weatherService');
const history = require('../models/History');

const router = express.Router();

router.get('/', async (req, res) => {
    const {city, state} = req.query;
    
    try {
        const weather = await getCurrentWeather(city, state);

        try {
            await history.create({
                city: weather.city,
                state: weather.state,
                country: weather.country,
                latitude: weather.latitude,
                longitude: weather.longitude
            });
        } catch (error) {
            console.error('Could not save search history:', error.message);
        }
        return res.json({weather});
    } catch {
        return res.status(502).json({
            error: 'Could not load weather. Check the city and state and try again.'
        });
    }
});

module.exports = router;