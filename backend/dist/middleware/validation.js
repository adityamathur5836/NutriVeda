"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const express_validator_1 = require("express-validator");
const errorHandler_1 = require("./errorHandler");
const validate = (validations) => {
    return async (req, res, next) => {
        await Promise.all(validations.map(validation => validation.run(req)));
        const errors = (0, express_validator_1.validationResult)(req);
        if (errors.isEmpty()) {
            return next();
        }
        const extractedErrors = [];
        errors.array().map(err => extractedErrors.push({
            field: err.type === 'field' ? err.path : 'unknown',
            message: err.msg
        }));
        throw new errorHandler_1.CustomError(`Validation failed: ${extractedErrors.map(e => `${e.field}: ${e.message}`).join(', ')}`, 400);
    };
};
exports.validate = validate;
//# sourceMappingURL=validation.js.map