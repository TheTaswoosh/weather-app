const express = require('express');
const history = require('../models/History');

const router = express.Router();

router.get('/', (req, res) => {
    res.render('history', { title: 'Search History' });
});

router.get('/data', async (req, res) => {
    const searches = await history.find().sort({ searchedAt: -1 });
    res.json(searches);
});

module.exports = router;