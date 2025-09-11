"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const express_validator_1 = require("express-validator");
const validation_1 = require("../middleware/validation");
const auth_1 = require("../middleware/auth");
const errorHandler_1 = require("../middleware/errorHandler");
const DietChartController_1 = require("../controllers/DietChartController");
const router = express_1.default.Router();
router.use(auth_1.authenticate);
const dietChartValidation = [
    (0, express_validator_1.body)('patient_id')
        .isUUID()
        .withMessage('Invalid patient ID format'),
    (0, express_validator_1.body)('name')
        .trim()
        .isLength({ min: 2, max: 200 })
        .withMessage('Diet chart name must be between 2 and 200 characters'),
    (0, express_validator_1.body)('description')
        .optional()
        .trim()
        .isLength({ max: 1000 })
        .withMessage('Description must be less than 1000 characters'),
    (0, express_validator_1.body)('start_date')
        .isISO8601()
        .withMessage('Start date must be a valid date'),
    (0, express_validator_1.body)('end_date')
        .isISO8601()
        .withMessage('End date must be a valid date'),
    (0, express_validator_1.body)('meals')
        .isArray()
        .withMessage('Meals must be an array'),
    (0, express_validator_1.body)('meals.*.meal_type')
        .isIn(['breakfast', 'lunch', 'dinner', 'snack'])
        .withMessage('Invalid meal type'),
    (0, express_validator_1.body)('meals.*.time')
        .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
        .withMessage('Time must be in HH:MM format'),
    (0, express_validator_1.body)('doctor_notes')
        .optional()
        .trim()
        .isLength({ max: 2000 })
        .withMessage('Doctor notes must be less than 2000 characters')
];
const searchValidation = [
    (0, express_validator_1.query)('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),
    (0, express_validator_1.query)('limit')
        .optional()
        .isInt({ min: 1, max: 50 })
        .withMessage('Limit must be between 1 and 50'),
    (0, express_validator_1.query)('patient_id')
        .optional()
        .isUUID()
        .withMessage('Invalid patient ID format'),
    (0, express_validator_1.query)('is_active')
        .optional()
        .isBoolean()
        .withMessage('is_active must be a boolean')
];
const idValidation = [
    (0, express_validator_1.param)('id')
        .isUUID()
        .withMessage('Invalid diet chart ID format')
];
router.get('/', (0, validation_1.validate)(searchValidation), (0, errorHandler_1.asyncHandler)(DietChartController_1.DietChartController.getDietCharts));
router.get('/:id', (0, validation_1.validate)(idValidation), (0, errorHandler_1.asyncHandler)(DietChartController_1.DietChartController.getDietChartById));
router.post('/', (0, validation_1.validate)(dietChartValidation), (0, errorHandler_1.asyncHandler)(DietChartController_1.DietChartController.createDietChart));
router.put('/:id', (0, validation_1.validate)([...idValidation, ...dietChartValidation]), (0, errorHandler_1.asyncHandler)(DietChartController_1.DietChartController.updateDietChart));
router.delete('/:id', (0, validation_1.validate)(idValidation), (0, errorHandler_1.asyncHandler)(DietChartController_1.DietChartController.deleteDietChart));
router.post('/generate', (0, errorHandler_1.asyncHandler)(DietChartController_1.DietChartController.generateDietChart));
exports.default = router;
//# sourceMappingURL=dietCharts.js.map