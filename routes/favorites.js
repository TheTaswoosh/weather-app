const express = require('express');
const router = express.Router();

//Mohnish's role
router.get('/', (req, res) => {
    res.send('favorites router works');
});

module.exports = router;