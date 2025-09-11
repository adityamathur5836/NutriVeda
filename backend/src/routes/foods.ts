import express from 'express';
import { query, param } from 'express-validator';
import { validate } from '../middleware/validation';
import { authenticate } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import { FoodController } from '../controllers/FoodController';

const router = express.Router();

// Apply authentication to all routes
router.use(authenticate);

// Search validation
const searchValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('search')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Search term must be less than 100 characters'),
  query('category')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Category must be less than 100 characters'),
  query('rasa')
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
  query('virya')
    .optional()
    .isIn(['heating', 'cooling'])
    .withMessage('Virya must be heating or cooling'),
  query('dosha_compatibility')
    .optional()
    .isIn(['vata', 'pitta', 'kapha'])
    .withMessage('Dosha compatibility must be vata, pitta, or kapha')
];

// ID validation
const idValidation = [
  param('id')
    .isUUID()
    .withMessage('Invalid food ID format')
];

// Routes
router.get('/', validate(searchValidation), asyncHandler(FoodController.searchFoods));
router.get('/categories', asyncHandler(FoodController.getCategories));
router.get('/dosha-compatible/:doshaType', asyncHandler(FoodController.getDoshaCompatibleFoods));
router.get('/:id', validate(idValidation), asyncHandler(FoodController.getFoodById));
router.post('/nutrition-calculator', asyncHandler(FoodController.calculateNutrition));

export default router;
