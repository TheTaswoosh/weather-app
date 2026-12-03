require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const express_app = express();

//view engine 
express_app.set('view engine', 'ejs');
express_app.set('views', path.join(__dirname, 'views'));

//middleware
express_app.use(express.urlencoded({ extended: true }));
express_app.use(express.json());
express_app.use(express.static(path.join(__dirname, 'public')));

//request logger middleware
express_app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(`${req.method} ${req.url} -> ${res.statusCode}`);
    });
    next();
});

//routers
express_app.use('/favorites', require('./routes/favorites'));
express_app.use('/weather', require('./routes/weather'));
express_app.use('/history', require('./routes/history'));

//home route
express_app.get('/', (req, res) => {
    res.render('index', { title: 'Home' });
});

//client errors(404)
express_app.use((req, res) => {
    res.status(404).render('404', { title: 'Not Found' });
});

//error handling
express_app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('error', { title: 'Error', message: err.message });
});

//connect to MongoDB and start the server
const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        express_app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Failed to connect to MongoDB', err);
    });
