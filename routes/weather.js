const express = require('express');
const router = express.Router();

//Parsa's role
router.get('/', (req, res) => {
    res.send('weather router works');
});

module.exports = router;