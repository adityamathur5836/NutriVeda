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
const FoodController_1 = require("../controllers/FoodController");
const router = express_1.default.Router();
router.use(auth_1.authenticate);
const searchValidation = [
    (0, express_validator_1.query)('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),
    (0, express_validator_1.query)('limit')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit must be between 1 and 100'),
    (0, express_validator_1.query)('search')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Search term must be less than 100 characters'),
    (0, express_validator_1.query)('category')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Category must be less than 100 characters'),
    (0, express_validator_1.query)('rasa')
        .optional()
        .custom((value) => {
        if (typeof value === 'string') {
            const rasaArray = value.split(',');
            const validRasa = ['sweet', 'sour', 'salty', 'bitter', 'pungent', 'astringent'];
            return rasaArray.every(r => validRasa.includes(r.trim()));
        }
        return true;
    })
        .withMessage('Invalid rasa values'),
    (0, express_validator_1.query)('virya')
        .optional()
        .isIn(['heating', 'cooling'])
        .withMessage('Virya must be heating or cooling'),
    (0, express_validator_1.query)('dosha_compatibility')
        .optional()
        .isIn(['vata', 'pitta', 'kapha'])
        .withMessage('Dosha compatibility must be vata, pitta, or kapha')
];
const idValidation = [
    (0, express_validator_1.param)('id')
        .isUUID()
        .withMessage('Invalid food ID format')
];
router.get('/', (0, validation_1.validate)(searchValidation), (0, errorHandler_1.asyncHandler)(FoodController_1.FoodController.searchFoods));
router.get('/categories', (0, errorHandler_1.asyncHandler)(FoodController_1.FoodController.getCategories));
router.get('/dosha-compatible/:doshaType', (0, errorHandler_1.asyncHandler)(FoodController_1.FoodController.getDoshaCompatibleFoods));
router.get('/:id', (0, validation_1.validate)(idValidation), (0, errorHandler_1.asyncHandler)(FoodController_1.FoodController.getFoodById));
router.post('/nutrition-calculator', (0, errorHandler_1.asyncHandler)(FoodController_1.FoodController.calculateNutrition));
exports.default = router;
//# sourceMappingURL=foods.js.map