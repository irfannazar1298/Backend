const path = require('path');
const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.get('/', (_req, res) => {
    res.status(200).json({
        success: true,
        message: 'Backend is running',
        data: {}
    });
});

app.use('/api/profiles', profileRoutes);
app.use('/profiles', profileRoutes);
app.use('/api/profile', profileRoutes);

app.use((_req, _res, next) => {
    const AppError = require('./utils/AppError');
    next(new AppError('Route not found', 404));
});

app.use(errorHandler);

module.exports = app;
