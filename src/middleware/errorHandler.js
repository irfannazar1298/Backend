const multer = require('multer');

const errorHandler = (err, _req, res, _next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    if (err instanceof multer.MulterError) {
        statusCode = 400;
        message = err.code === 'LIMIT_FILE_SIZE'
            ? 'Avatar image must be 5 MB or smaller'
            : err.message;
    }

    res.status(statusCode).json({
        success: false,
        message,
        data: {}
    });
};

module.exports = errorHandler;
