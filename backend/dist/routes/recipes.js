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
const RecipeController_1 = require("../controllers/RecipeController");
const router = express_1.default.Router();
router.use(auth_1.authenticate);
const recipeValidation = [
    (0, express_validator_1.body)('name')
        .trim()
        .isLength({ min: 2, max: 200 })
        .withMessage('Recipe name must be between 2 and 200 characters'),
    (0, express_validator_1.body)('description')
        .optional()
        .trim()
        .isLength({ max: 1000 })
        .withMessage('Description must be less than 1000 characters'),
    (0, express_validator_1.body)('ingredients')
        .isArray({ min: 1 })
        .withMessage('At least one ingredient is required'),
    (0, express_validator_1.body)('ingredients.*.food_id')
        .isUUID()
        .withMessage('Invalid food ID format'),
    (0, express_validator_1.body)('ingredients.*.quantity')
        .isFloat({ min: 0.1 })
        .withMessage('Quantity must be greater than 0'),
    (0, express_validator_1.body)('ingredients.*.unit')
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Unit must be between 1 and 50 characters'),
    (0, express_validator_1.body)('instructions')
        .isArray({ min: 1 })
        .withMessage('At least one instruction step is required'),
    (0, express_validator_1.body)('instructions.*')
        .trim()
        .isLength({ min: 1, max: 500 })
        .withMessage('Each instruction must be between 1 and 500 characters'),
    (0, express_validator_1.body)('prep_time')
        .isInt({ min: 0 })
        .withMessage('Prep time must be a non-negative integer'),
    (0, express_validator_1.body)('cook_time')
        .isInt({ min: 0 })
        .withMessage('Cook time must be a non-negative integer'),
    (0, express_validator_1.body)('servings')
        .isInt({ min: 1 })
        .withMessage('Servings must be at least 1'),
    (0, express_validator_1.body)('meal_type')
        .isIn(['breakfast', 'lunch', 'dinner', 'snack'])
        .withMessage('Meal type must be breakfast, lunch, dinner, or snack')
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
    (0, express_validator_1.query)('search')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Search term must be less than 100 characters'),
    (0, express_validator_1.query)('meal_type')
        .optional()
        .isIn(['breakfast', 'lunch', 'dinner', 'snack'])
        .withMessage('Invalid meal type')
];
const idValidation = [
    (0, express_validator_1.param)('id')
        .isUUID()
        .withMessage('Invalid recipe ID format')
];
router.get('/', (0, validation_1.validate)(searchValidation), (0, errorHandler_1.asyncHandler)(RecipeController_1.RecipeController.getRecipes));
router.get('/:id', (0, validation_1.validate)(idValidation), (0, errorHandler_1.asyncHandler)(RecipeController_1.RecipeController.getRecipeById));
router.post('/', (0, validation_1.validate)(recipeValidation), (0, errorHandler_1.asyncHandler)(RecipeController_1.RecipeController.createRecipe));
router.put('/:id', (0, validation_1.validate)([...idValidation, ...recipeValidation]), (0, errorHandler_1.asyncHandler)(RecipeController_1.RecipeController.updateRecipe));
router.delete('/:id', (0, validation_1.validate)(idValidation), (0, errorHandler_1.asyncHandler)(RecipeController_1.RecipeController.deleteRecipe));
exports.default = router;
//# sourceMappingURL=recipes.js.map