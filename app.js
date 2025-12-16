const express = require('express');
const session = require('express-session');
const connectDB = require('./db/connection');
const userRoutes = require('./routes/userRoutes');
const path = require('path');

const app = express();

connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialized: false
}));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.use('/', userRoutes);

// Start server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
