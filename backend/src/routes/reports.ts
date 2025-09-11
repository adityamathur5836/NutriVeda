import express from 'express';
import { query, param } from 'express-validator';
import { validate } from '../middleware/validation';
import { authenticate } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import { ReportController } from '../controllers/ReportController';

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
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be between 1 and 50'),
  query('patient_id')
    .optional()
    .isUUID()
    .withMessage('Invalid patient ID format'),
  query('report_type')
    .optional()
    .isIn(['progress', 'diet_analysis', 'dosha_assessment'])
    .withMessage('Invalid report type')
];

// ID validation
const idValidation = [
  param('id')
    .isUUID()
    .withMessage('Invalid ID format')
];

// Routes
router.get('/', validate(searchValidation), asyncHandler(ReportController.getReports));
router.get('/patient/:id', validate(idValidation), asyncHandler(ReportController.getPatientReports));
router.post('/generate/:patientId', validate(idValidation), asyncHandler(ReportController.generateReport));
router.get('/export/:id', validate(idValidation), asyncHandler(ReportController.exportReport));

export default router;
