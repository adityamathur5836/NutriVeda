"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = void 0;
const notFound = (req, res, next) => {
    res.status(404).json({
        success: false,
        error: {
            message: `Route ${req.originalUrl} not found`,
            method: req.method,
            path: req.originalUrl,
        },
        timestamp: new Date().toISOString(),
    });
};
exports.notFound = notFound;
//# sourceMappingURL=notFound.js.map