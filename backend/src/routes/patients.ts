import express from 'express';
import { body, query, param } from 'express-validator';
import { validate } from '../middleware/validation';
import { authenticate } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import { PatientController } from '../controllers/PatientController';

const router = express.Router();

// Apply authentication to all routes
router.use(authenticate);

// Patient validation rules
const patientValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('age')
    .isInt({ min: 1, max: 150 })
    .withMessage('Age must be between 1 and 150'),
  body('gender')
    .isIn(['male', 'female', 'other'])
    .withMessage('Gender must be male, female, or other'),
  body('weight')
    .isFloat({ min: 1, max: 500 })
    .withMessage('Weight must be between 1 and 500 kg'),
  body('height')
    .isFloat({ min: 30, max: 300 })
    .withMessage('Height must be between 30 and 300 cm'),
  body('dosha_type')
    .isIn(['vata', 'pitta', 'kapha', 'vata-pitta', 'pitta-kapha', 'vata-kapha', 'tridosha'])
    .withMessage('Invalid dosha type'),
  body('lifestyle_habits')
    .isArray()
    .withMessage('Lifestyle habits must be an array'),
  body('digestion_patterns')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Digestion patterns must be between 1 and 500 characters'),
  body('health_goals')
    .isArray()
    .withMessage('Health goals must be an array'),
  body('medical_conditions')
    .optional()
    .isArray()
    .withMessage('Medical conditions must be an array'),
  body('allergies')
    .optional()
    .isArray()
    .withMessage('Allergies must be an array')
];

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
  query('dosha_type')
    .optional()
    .isIn(['vata', 'pitta', 'kapha', 'vata-pitta', 'pitta-kapha', 'vata-kapha', 'tridosha'])
    .withMessage('Invalid dosha type')
];

// ID validation
const idValidation = [
  param('id')
    .isUUID()
    .withMessage('Invalid patient ID format')
];

// Routes
router.get('/', validate(searchValidation), asyncHandler(PatientController.getPatients));
router.get('/stats', asyncHandler(PatientController.getPatientStats));
router.get('/:id', validate(idValidation), asyncHandler(PatientController.getPatientById));
router.post('/', validate(patientValidation), asyncHandler(PatientController.createPatient));
router.put('/:id', validate([...idValidation, ...patientValidation]), asyncHandler(PatientController.updatePatient));
router.delete('/:id', validate(idValidation), asyncHandler(PatientController.deletePatient));

export default router;
