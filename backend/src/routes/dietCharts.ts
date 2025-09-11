import express from 'express';
import { body, query, param } from 'express-validator';
import { validate } from '../middleware/validation';
import { authenticate } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import { DietChartController } from '../controllers/DietChartController';

const router = express.Router();

// Apply authentication to all routes
router.use(authenticate);

// Diet chart validation rules
const dietChartValidation = [
  body('patient_id')
    .isUUID()
    .withMessage('Invalid patient ID format'),
  body('name')
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('Diet chart name must be between 2 and 200 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters'),
  body('start_date')
    .isISO8601()
    .withMessage('Start date must be a valid date'),
  body('end_date')
    .isISO8601()
    .withMessage('End date must be a valid date'),
  body('meals')
    .isArray()
    .withMessage('Meals must be an array'),
  body('meals.*.meal_type')
    .isIn(['breakfast', 'lunch', 'dinner', 'snack'])
    .withMessage('Invalid meal type'),
  body('meals.*.time')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Time must be in HH:MM format'),
  body('doctor_notes')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Doctor notes must be less than 2000 characters')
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
  query('patient_id')
    .optional()
    .isUUID()
    .withMessage('Invalid patient ID format'),
  query('is_active')
    .optional()
    .isBoolean()
    .withMessage('is_active must be a boolean')
];

// ID validation
const idValidation = [
  param('id')
    .isUUID()
    .withMessage('Invalid diet chart ID format')
];

// Routes
router.get('/', validate(searchValidation), asyncHandler(DietChartController.getDietCharts));
router.get('/:id', validate(idValidation), asyncHandler(DietChartController.getDietChartById));
router.post('/', validate(dietChartValidation), asyncHandler(DietChartController.createDietChart));
router.put('/:id', validate([...idValidation, ...dietChartValidation]), asyncHandler(DietChartController.updateDietChart));
router.delete('/:id', validate(idValidation), asyncHandler(DietChartController.deleteDietChart));
router.post('/generate', asyncHandler(DietChartController.generateDietChart));

export default router;
