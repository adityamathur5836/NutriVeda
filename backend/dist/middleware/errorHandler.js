"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.asyncHandler = exports.errorHandler = exports.createError = exports.CustomError = void 0;
class CustomError extends Error {
    constructor(message, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.CustomError = CustomError;
const createError = (message, statusCode = 500) => {
    return new CustomError(message, statusCode);
};
exports.createError = createError;
const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;
    console.error('Error:', {
        message: err.message,
        stack: err.stack,
        url: req.url,
        method: req.method,
        ip: req.ip,
        timestamp: new Date().toISOString(),
    });
    let message = 'Internal Server Error';
    let statusCode = 500;
    if (err.name === 'CastError') {
        message = 'Resource not found';
        statusCode = 404;
    }
    if (err.name === 'MongoError' && err.code === 11000) {
        message = 'Duplicate field value entered';
        statusCode = 400;
    }
    if (err.name === 'ValidationError') {
        message = Object.values(err.errors).map((val) => val.message).join(', ');
        statusCode = 400;
    }
    if (err.name === 'JsonWebTokenError') {
        message = 'Invalid token';
        statusCode = 401;
    }
    if (err.name === 'TokenExpiredError') {
        message = 'Token expired';
        statusCode = 401;
    }
    if (err.name === 'error' && err.code) {
        switch (err.code) {
            case '23505':
                message = 'Duplicate entry found';
                statusCode = 400;
                break;
            case '23503':
                message = 'Referenced record not found';
                statusCode = 400;
                break;
            case '23502':
                message = 'Required field is missing';
                statusCode = 400;
                break;
            case '22P02':
                message = 'Invalid data format';
                statusCode = 400;
                break;
            default:
                message = 'Database error occurred';
                statusCode = 500;
        }
    }
    if (err.statusCode) {
        statusCode = err.statusCode;
    }
    if (err.isOperational) {
        message = err.message;
    }
    res.status(statusCode).json({
        success: false,
        error: {
            message,
            ...(process.env.NODE_ENV === 'development' && {
                stack: err.stack,
                details: err,
            }),
        },
        timestamp: new Date().toISOString(),
    });
};
exports.errorHandler = errorHandler;
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};
exports.asyncHandler = asyncHandler;
//# sourceMappingURL=errorHandler.js.map