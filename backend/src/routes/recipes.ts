import express from 'express';
import { body, query, param } from 'express-validator';
import { validate } from '../middleware/validation';
import { authenticate } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import { RecipeController } from '../controllers/RecipeController';

const router = express.Router();

// Apply authentication to all routes
router.use(authenticate);

// Recipe validation rules
const recipeValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('Recipe name must be between 2 and 200 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters'),
  body('ingredients')
    .isArray({ min: 1 })
    .withMessage('At least one ingredient is required'),
  body('ingredients.*.food_id')
    .isUUID()
    .withMessage('Invalid food ID format'),
  body('ingredients.*.quantity')
    .isFloat({ min: 0.1 })
    .withMessage('Quantity must be greater than 0'),
  body('ingredients.*.unit')
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('Unit must be between 1 and 50 characters'),
  body('instructions')
    .isArray({ min: 1 })
    .withMessage('At least one instruction step is required'),
  body('instructions.*')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Each instruction must be between 1 and 500 characters'),
  body('prep_time')
    .isInt({ min: 0 })
    .withMessage('Prep time must be a non-negative integer'),
  body('cook_time')
    .isInt({ min: 0 })
    .withMessage('Cook time must be a non-negative integer'),
  body('servings')
    .isInt({ min: 1 })
    .withMessage('Servings must be at least 1'),
  body('meal_type')
    .isIn(['breakfast', 'lunch', 'dinner', 'snack'])
    .withMessage('Meal type must be breakfast, lunch, dinner, or snack')
];

// Search validation
const searchValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be between 1 and 50'),
  query('search')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Search term must be less than 100 characters'),
  query('meal_type')
    .optional()
    .isIn(['breakfast', 'lunch', 'dinner', 'snack'])
    .withMessage('Invalid meal type')
];

// ID validation
const idValidation = [
  param('id')
    .isUUID()
    .withMessage('Invalid recipe ID format')
];

// Routes
router.get('/', validate(searchValidation), asyncHandler(RecipeController.getRecipes));
router.get('/:id', validate(idValidation), asyncHandler(RecipeController.getRecipeById));
router.post('/', validate(recipeValidation), asyncHandler(RecipeController.createRecipe));
router.put('/:id', validate([...idValidation, ...recipeValidation]), asyncHandler(RecipeController.updateRecipe));
router.delete('/:id', validate(idValidation), asyncHandler(RecipeController.deleteRecipe));

export default router;
